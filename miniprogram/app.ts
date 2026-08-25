import type { UserProfile } from './types/index';
import { restoreStoredSession } from './utils/session';

App<IAppOption>({
  globalData: {
    apiBaseUrl: 'http://localhost:8080/api',
    token: '',
    user: null,
  },

  onLaunch() {
    // 启动时恢复本地会话，让页面刷新后仍能携带 Authorization 请求头。
    restoreStoredSession();
  },

  onShow() {
    restoreStoredSession();
  },
});

interface IAppOption {
  globalData: {
    apiBaseUrl: string;
    token: string;
    user: UserProfile | null;
  };
}
