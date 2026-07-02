import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { env } from "../../lib/env.js";
import { AuthenticationError, ConflictError } from "../../common/errors/index.js";
import { AuthRepository } from "./auth.repository.js";
import type { RegisterInput, LoginInput, ChangePasswordInput } from "./auth.schema.js";
import type { AuthTokens, UserResponse, TokenPayload } from "./auth.types.js";
import { AUTH_CONSTANTS, AUTH_MESSAGES } from "./auth.constants.js";

export class AuthService {
  private readonly repository: AuthRepository;

  constructor() {
    this.repository = new AuthRepository();
  }

  async register(data: RegisterInput): Promise<{ user: UserResponse; tokens: AuthTokens }> {
    const existingUser = await this.repository.findUserByEmail(data.email);
    if (existingUser) {
      throw new ConflictError(AUTH_MESSAGES.EMAIL_EXISTS);
    }

    const passwordHash = await argon2.hash(data.password);
    const user = await this.repository.createUser({ ...data, passwordHash });

    const tokens = await this.generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    await this.repository.updateUserLastLogin(user.id);

    return {
      user: this.sanitizeUser(user),
      tokens,
    };
  }

  async login(data: LoginInput): Promise<{ user: UserResponse; tokens: AuthTokens }> {
    const user = await this.repository.findUserByEmail(data.email);
    if (!user) {
      throw new AuthenticationError(AUTH_MESSAGES.INVALID_CREDENTIALS);
    }

    if (user.status !== "ACTIVE") {
      throw new AuthenticationError(AUTH_MESSAGES.ACCOUNT_DISABLED);
    }

    const validPassword = await argon2.verify(user.passwordHash, data.password);
    if (!validPassword) {
      throw new AuthenticationError(AUTH_MESSAGES.INVALID_CREDENTIALS);
    }

    const tokens = await this.generateTokens({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    await this.repository.updateUserLastLogin(user.id);

    return {
      user: this.sanitizeUser(user),
      tokens,
    };
  }

  async logout(refreshToken: string): Promise<void> {
    await this.repository.deleteRefreshToken(refreshToken);
  }

  async refreshToken(token: string): Promise<AuthTokens> {
    const refreshToken = await this.repository.findRefreshToken(token);
    if (!refreshToken) {
      throw new AuthenticationError(AUTH_MESSAGES.TOKEN_INVALID);
    }

    if (new Date(refreshToken.expiresAt) < new Date()) {
      await this.repository.deleteRefreshToken(token);
      throw new AuthenticationError(AUTH_MESSAGES.TOKEN_EXPIRED);
    }

    // Delete old refresh token (rotation)
    await this.repository.deleteRefreshToken(token);

    // Generate new tokens
    const tokens = await this.generateTokens({
      userId: refreshToken.user.id,
      email: refreshToken.user.email,
      role: refreshToken.user.role,
    });

    return tokens;
  }

  async getMe(userId: string): Promise<UserResponse> {
    const user = await this.repository.findUserById(userId);
    if (!user) {
      throw new AuthenticationError(AUTH_MESSAGES.USER_NOT_FOUND);
    }
    return this.sanitizeUser(user);
  }

  async changePassword(userId: string, data: ChangePasswordInput): Promise<void> {
    const user = await this.repository.findUserById(userId);
    if (!user) {
      throw new AuthenticationError(AUTH_MESSAGES.USER_NOT_FOUND);
    }

    const validPassword = await argon2.verify(user.passwordHash, data.currentPassword);
    if (!validPassword) {
      throw new AuthenticationError(AUTH_MESSAGES.INVALID_CREDENTIALS);
    }

    const passwordHash = await argon2.hash(data.newPassword);
    await this.repository.updatePassword(userId, passwordHash);

    // Invalidate all refresh tokens
    await this.repository.deleteUserRefreshTokens(userId);
  }

  private async generateTokens(payload: TokenPayload): Promise<AuthTokens> {
    const accessToken = jwt.sign(payload, env.JWT_SECRET, {
      expiresIn: AUTH_CONSTANTS.ACCESS_TOKEN_EXPIRY,
    });

    const refreshToken = jwt.sign(payload, env.JWT_REFRESH_SECRET, {
      expiresIn: AUTH_CONSTANTS.REFRESH_TOKEN_EXPIRY,
    });

    // Store refresh token in database
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    await this.repository.createRefreshToken(
      payload.userId,
      refreshToken,
      expiresAt,
    );

    return { accessToken, refreshToken };
  }

  private sanitizeUser(user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    status: string;
    createdAt: Date;
  }): UserResponse {
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      status: user.status,
      createdAt: user.createdAt,
    };
  }

  verifyAccessToken(token: string): TokenPayload {
    return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
  }
}
