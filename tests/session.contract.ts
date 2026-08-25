import type { UserProfile } from '../miniprogram/types/index';
import {
  applyLoginSession,
  entryPathForUser,
  homePathForRole,
  needsRoleSelection,
  restoreCurrentUser,
  restoreStoredSession,
} from '../miniprogram/utils/session';

function assertEqual<T>(actual: T, expected: T): void {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

const app = {
  globalData: {
    apiBaseUrl: 'http://localhost:8080/api',
    token: '',
    user: null as UserProfile | null,
  },
};

const storage: Record<string, string> = {};
const wxStub = {
  setStorageSync(key: string, value: string) {
    storage[key] = value;
  },
  getStorageSync(key: string) {
    return storage[key] ?? '';
  },
  removeStorageSync(key: string) {
    delete storage[key];
  },
};

(globalThis as unknown as { wx: WechatMiniprogram.Wx }).wx = wxStub as unknown as WechatMiniprogram.Wx;
(globalThis as unknown as { getApp: typeof getApp }).getApp = (() => app) as unknown as typeof getApp;

const diner: UserProfile = {
  id: 1,
  openid: 'dev_diner',
  role: 'diner',
  nickname: '食客',
  avatarUrl: '',
  phone: null,
};

const undecided: UserProfile = {
  ...diner,
  role: null,
};

assertEqual(homePathForRole('chef'), '/pages/chef/dashboard/index');
assertEqual(homePathForRole('diner'), '/pages/diner/home/index');
assertEqual(needsRoleSelection(undecided), true);
assertEqual(needsRoleSelection(diner), false);
assertEqual(entryPathForUser(undecided), '/pages/auth/role/index');
assertEqual(entryPathForUser(diner), '/pages/diner/home/index');

applyLoginSession({ token: 'token-1', user: diner });

assertEqual(app.globalData.token, 'token-1');
assertEqual(storage.authToken, 'token-1');
assertEqual(restoreCurrentUser()?.id, 1);
assertEqual(app.globalData.user?.role, 'diner');

app.globalData.token = '';
app.globalData.user = null;

const restoredSession = restoreStoredSession();

assertEqual(restoredSession.token, 'token-1');
assertEqual(restoredSession.user?.id, 1);
assertEqual(app.globalData.token, 'token-1');
assertEqual((app.globalData.user as UserProfile | null)?.role, 'diner');
