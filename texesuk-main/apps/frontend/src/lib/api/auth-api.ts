import type { AuthResponse, LoginRequest, RegisterRequest, User } from "@/types/auth.types";

const STORAGE_KEYS = {
  USERS: "texesuk_users",
  CURRENT_USER: "texesuk_current_user",
};

const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

function getUsers(): (User & { password: string })[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEYS.USERS);
  return data ? JSON.parse(data) : [];
}

function saveUsers(users: (User & { password: string })[]) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function saveCurrentUser(user: User) {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
}

function clearCurrentUser() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

export const authApi = {
  async register(data: RegisterRequest): Promise<AuthResponse> {
    await delay(600);
    const users = getUsers();

    const existing = users.find((u) => u.email === data.email);
    if (existing) {
      throw new Error("An account with this email already exists");
    }

    const newUser: User & { password: string } = {
      id: `user-${Math.random().toString(36).substring(2, 9)}`,
      email: data.email,
      password: data.password,
      firstName: data.firstName,
      lastName: data.lastName,
      role: data.role || "PARTICIPANT",
      status: "ACTIVE",
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    const { password: _, ...userWithoutPassword } = newUser;
    saveCurrentUser(userWithoutPassword);

    return {
      user: userWithoutPassword,
      accessToken: `mock-token-${newUser.id}`,
    };
  },

  async login(data: LoginRequest): Promise<AuthResponse> {
    await delay(600);
    const users = getUsers();

    const user = users.find((u) => u.email === data.email);
    if (!user || user.password !== data.password) {
      throw new Error("Invalid email or password");
    }

    const { password: _, ...userWithoutPassword } = user;
    saveCurrentUser(userWithoutPassword);

    return {
      user: userWithoutPassword,
      accessToken: `mock-token-${user.id}`,
    };
  },

  async logout(): Promise<void> {
    await delay(200);
    clearCurrentUser();
  },

  async refreshToken(): Promise<{ accessToken: string }> {
    await delay(200);
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!data) {
      throw new Error("No active session");
    }
    const user: User = JSON.parse(data);
    return { accessToken: `mock-token-${user.id}` };
  },

  async getMe(): Promise<User> {
    await delay(200);
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!data) {
      throw new Error("Not authenticated");
    }
    return JSON.parse(data);
  },

  async changePassword(data: { currentPassword: string; newPassword: string }): Promise<void> {
    await delay(400);
    const currentUserData = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!currentUserData) {
      throw new Error("Not authenticated");
    }
    const currentUser: User = JSON.parse(currentUserData);
    const users = getUsers();
    const idx = users.findIndex((u) => u.id === currentUser.id);

    if (idx === -1) {
      throw new Error("User not found");
    }
    if (users[idx].password !== data.currentPassword) {
      throw new Error("Current password is incorrect");
    }

    users[idx].password = data.newPassword;
    saveUsers(users);
  },
};
