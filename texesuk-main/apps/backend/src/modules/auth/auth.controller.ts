import type { Request, Response, NextFunction } from "express";
import { BaseController } from "../../core/base/base.controller.js";
import { AuthService } from "./auth.service.js";
import { ResponseBuilder } from "../../common/responses/index.js";
import { AUTH_CONSTANTS, AUTH_MESSAGES } from "./auth.constants.js";
import type { RegisterInput, LoginInput, ChangePasswordInput } from "./auth.schema.js";

export class AuthController extends BaseController {
  private readonly service: AuthService;

  constructor() {
    super();
    this.service = new AuthService();
  }

  protected async handleRequest(req: Request, res: Response, _next: NextFunction): Promise<void> {
    const action = req.path.split("/").pop();

    switch (action) {
      case "register":
        await this.register(req, res);
        break;
      case "login":
        await this.login(req, res);
        break;
      case "logout":
        await this.logout(req, res);
        break;
      case "refresh":
        await this.refreshToken(req, res);
        break;
      case "me":
        await this.getMe(req, res);
        break;
      case "change-password":
        await this.changePassword(req, res);
        break;
      default:
        ResponseBuilder.notFound(res, "Endpoint not found");
    }
  }

  private async register(req: Request, res: Response): Promise<void> {
    const data = req.body as RegisterInput;
    const result = await this.service.register(data);

    res.cookie(AUTH_CONSTANTS.REFRESH_TOKEN_COOKIE, result.tokens.refreshToken, {
      ...AUTH_CONSTANTS.COOKIE_OPTIONS,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    ResponseBuilder.created(res, {
      user: result.user,
      accessToken: result.tokens.accessToken,
    }, AUTH_MESSAGES.REGISTER_SUCCESS);
  }

  private async login(req: Request, res: Response): Promise<void> {
    const data = req.body as LoginInput;
    const result = await this.service.login(data);

    res.cookie(AUTH_CONSTANTS.REFRESH_TOKEN_COOKIE, result.tokens.refreshToken, {
      ...AUTH_CONSTANTS.COOKIE_OPTIONS,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    ResponseBuilder.success(res, {
      user: result.user,
      accessToken: result.tokens.accessToken,
    }, AUTH_MESSAGES.LOGIN_SUCCESS);
  }

  private async logout(req: Request, res: Response): Promise<void> {
    const refreshToken = req.cookies[AUTH_CONSTANTS.REFRESH_TOKEN_COOKIE];
    if (refreshToken) {
      await this.service.logout(refreshToken);
    }

    res.clearCookie(AUTH_CONSTANTS.REFRESH_TOKEN_COOKIE);
    ResponseBuilder.success(res, null, AUTH_MESSAGES.LOGOUT_SUCCESS);
  }

  private async refreshToken(req: Request, res: Response): Promise<void> {
    const refreshToken = req.cookies[AUTH_CONSTANTS.REFRESH_TOKEN_COOKIE];
    if (!refreshToken) {
      ResponseBuilder.unauthorized(res, AUTH_MESSAGES.TOKEN_INVALID);
      return;
    }

    const tokens = await this.service.refreshToken(refreshToken);

    res.cookie(AUTH_CONSTANTS.REFRESH_TOKEN_COOKIE, tokens.refreshToken, {
      ...AUTH_CONSTANTS.COOKIE_OPTIONS,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    ResponseBuilder.success(res, {
      accessToken: tokens.accessToken,
    }, AUTH_MESSAGES.TOKEN_REFRESHED);
  }

  private async getMe(req: Request, res: Response): Promise<void> {
    const user = await this.service.getMe(req.userId!);
    ResponseBuilder.success(res, user);
  }

  private async changePassword(req: Request, res: Response): Promise<void> {
    const data = req.body as ChangePasswordInput;
    await this.service.changePassword(req.userId!, data);

    res.clearCookie(AUTH_CONSTANTS.REFRESH_TOKEN_COOKIE);
    ResponseBuilder.success(res, null, AUTH_MESSAGES.PASSWORD_CHANGED);
  }
}
