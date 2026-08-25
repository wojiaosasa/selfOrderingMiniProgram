import type { UserProfile, UserRole } from '@/types/index';
import { request } from './request';

export interface LoginResult {
  token: string;
  user: UserProfile;
}

export function loginWithWechat(code: string): Promise<LoginResult> {
  return request<LoginResult, { code: string }>('/wechat/login', {
    method: 'POST',
    data: { code },
  });
}

export function getMe(): Promise<UserProfile> {
  return request<UserProfile>('/me');
}

export function updateMyProfile(profile: Partial<UserProfile>): Promise<UserProfile> {
  return request<UserProfile, Partial<UserProfile>>('/me/profile', {
    method: 'PUT',
    data: profile,
  });
}

export function selectRole(role: UserRole): Promise<UserProfile> {
  return request<UserProfile, { role: UserRole }>('/me/role', {
    method: 'POST',
    data: { role },
  });
}
