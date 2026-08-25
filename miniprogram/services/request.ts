import type { ApiResponse } from '@/types/index';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type RequestBody = WechatMiniprogram.IAnyObject | string | ArrayBuffer;

interface RequestOptions<TBody extends RequestBody> {
  method?: HttpMethod;
  data?: TBody;
}

export function request<TData, TBody extends RequestBody = WechatMiniprogram.IAnyObject>(
  path: string,
  options: RequestOptions<TBody> = {},
): Promise<TData> {
  const app = getApp<{ globalData: { apiBaseUrl: string; token: string } }>();
  const method = options.method ?? 'GET';

  return new Promise((resolve, reject) => {
    wx.request<ApiResponse<TData>>({
      url: `${app.globalData.apiBaseUrl}${path}`,
      method: method as WechatMiniprogram.RequestOption['method'],
      data: options.data,
      header: {
        Authorization: app.globalData.token ? `Bearer ${app.globalData.token}` : '',
      },
      success: (response) => {
        const body = response.data;
        if (response.statusCode >= 200 && response.statusCode < 300 && body.code === 0 && body.data !== null) {
          resolve(body.data);
          return;
        }
        reject(new Error(body.message || '请求失败'));
      },
      fail: reject,
    });
  });
}
