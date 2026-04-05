import api from './api';
import { LoginRequest, LoginResponse } from '../types';

/** 認証サービス */
export const authService = {
  /** ログイン */
  async login(request: LoginRequest): Promise<LoginResponse> {
    const { data } = await api.post<LoginResponse>('/auth/login', request);
    localStorage.setItem('token', data.token);
    localStorage.setItem('username', data.username);
    localStorage.setItem('role', data.role);
    return data;
  },

  /** ログアウト */
  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
  },

  /** ログイン済みか判定 */
  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  },

  /** ユーザー名を取得 */
  getUsername(): string {
    return localStorage.getItem('username') || '';
  },

  /** ロールを取得 */
  getRole(): string {
    return localStorage.getItem('role') || '';
  },
};
