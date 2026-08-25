import type { UserProfile, UserRole } from '../types/index';

const AUTH_TOKEN_KEY = 'authToken';
const CURRENT_USER_KEY = 'currentUser';

interface AppOption {
  globalData: {
    apiBaseUrl: string;
    token: string;
    user: UserProfile | null;
  };
}

interface LoginSession {
  token: string;
  user: UserProfile;
}

interface StoredSession {
  token: string;
  user: UserProfile | null;
}

export function getTypedApp(): AppOption {
  return getApp<AppOption>();
}

export function homePathForRole(role: UserRole): string {
  return role === 'chef' ? '/pages/chef/dashboard/index' : '/pages/diner/home/index';
}

export function needsRoleSelection(user: UserProfile): boolean {
  return user.role === null;
}

export function entryPathForUser(user: UserProfile): string {
  return needsRoleSelection(user) || user.role === null
    ? '/pages/auth/role/index'
    : homePathForRole(user.role);
}

export function applyLoginSession(session: LoginSession): void {
  const app = getTypedApp();
  app.globalData.token = session.token;
  app.globalData.user = session.user;
  wx.setStorageSync(AUTH_TOKEN_KEY, session.token);
  wx.setStorageSync(CURRENT_USER_KEY, JSON.stringify(session.user));
}

export function applyCurrentUser(user: UserProfile): void {
  getTypedApp().globalData.user = user;
  wx.setStorageSync(CURRENT_USER_KEY, JSON.stringify(user));
}

export function restoreAuthToken(): string {
  const token = wx.getStorageSync(AUTH_TOKEN_KEY);
  const normalizedToken = typeof token === 'string' ? token : '';
  getTypedApp().globalData.token = normalizedToken;
  return normalizedToken;
}

export function restoreCurrentUser(): UserProfile | null {
  const storedUser = wx.getStorageSync(CURRENT_USER_KEY);
  if (typeof storedUser !== 'string' || !storedUser) {
    getTypedApp().globalData.user = null;
    return null;
  }

  try {
    const user = JSON.parse(storedUser) as UserProfile;
    getTypedApp().globalData.user = user;
    return user;
  } catch {
    wx.removeStorageSync(CURRENT_USER_KEY);
    getTypedApp().globalData.user = null;
    return null;
  }
}

export function restoreStoredSession(): StoredSession {
  // globalData 是运行时内存，开发者工具热启动或回到入口页时要以本地存储为准重建。
  return {
    token: restoreAuthToken(),
    user: restoreCurrentUser(),
  };
}
