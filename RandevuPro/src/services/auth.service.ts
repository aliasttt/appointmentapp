import type { User, AuthTokens, LoginCredentials, RegisterPayload } from '../types';
import { mockStorage, MOCK_KEYS } from './mockStorage';

const DEMO_USER: User = {
  id: 'user-1',
  email: 'demo@randevupro.com',
  first_name: 'Demo',
  last_name: 'Kullanıcı',
  business: 'biz-1',
};

// In real API: POST /auth/login, /auth/register, /auth/refresh, GET /auth/me
export const authService = {
  async login(credentials: LoginCredentials): Promise<{ user: User; tokens: AuthTokens }> {
    // Mock: accept any email/password, return demo user
    const tokens: AuthTokens = { access: 'mock-jwt-' + Date.now(), refresh: 'mock-refresh' };
    await mockStorage.setItem(MOCK_KEYS.AUTH, { user: DEMO_USER, tokens });
    return { user: DEMO_USER, tokens };
  },

  async register(payload: RegisterPayload): Promise<{ user: User; tokens: AuthTokens }> {
    const user: User = {
      id: 'user-' + Date.now(),
      email: payload.email,
      first_name: payload.first_name,
      last_name: payload.last_name,
      business: 'biz-1',
    };
    const tokens: AuthTokens = { access: 'mock-jwt-' + Date.now(), refresh: 'mock-refresh' };
    await mockStorage.setItem(MOCK_KEYS.AUTH, { user, tokens });
    return { user, tokens };
  },

  async logout(): Promise<void> {
    await mockStorage.removeItem(MOCK_KEYS.AUTH);
  },

  async getSession(): Promise<{ user: User; tokens: AuthTokens } | null> {
    return mockStorage.getItem<{ user: User; tokens: AuthTokens }>(MOCK_KEYS.AUTH);
  },

  async refreshToken(): Promise<AuthTokens> {
    const session = await mockStorage.getItem<{ user: User; tokens: AuthTokens }>(MOCK_KEYS.AUTH);
    if (!session) throw new Error('No session');
    const tokens: AuthTokens = { access: 'mock-jwt-' + Date.now(), refresh: session.tokens.refresh };
    await mockStorage.setItem(MOCK_KEYS.AUTH, { ...session, tokens });
    return tokens;
  },
};
