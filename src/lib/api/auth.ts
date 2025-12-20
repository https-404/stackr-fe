import axios from 'axios';
import { urls } from './urls';
import type {
  RegisterRequest,
  LoginRequest,
  AuthResponse,
  RefreshTokenResponse,
} from '@/types/auth';

export class ApiError extends Error {
  status: number;
  error?: string;

  constructor(status: number, message: string, error?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.error = error;
  }
}

export const authApi = {
  async register(credentials: RegisterRequest): Promise<AuthResponse> {
    try {
      const response = await axios.post<AuthResponse>(
        urls.auth.register,
        credentials,
        {
          headers: {
            'Content-Type': 'application/json',
            accept: 'application/json',
          },
        }
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status || 500;
        const message =
          error.response?.data?.message || error.message || 'Registration failed';
        const errorDetail = error.response?.data?.error;
        throw new ApiError(status, message, errorDetail);
      }
      throw new ApiError(500, 'An unexpected error occurred');
    }
  },

  async login(credentials: LoginRequest): Promise<AuthResponse> {
    try {
      const response = await axios.post<AuthResponse>(
        urls.auth.login,
        credentials,
        {
          headers: {
            'Content-Type': 'application/json',
            accept: 'application/json',
          },
        }
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status || 500;
        const message =
          error.response?.data?.message || error.message || 'Login failed';
        const errorDetail = error.response?.data?.error;
        throw new ApiError(status, message, errorDetail);
      }
      throw new ApiError(500, 'An unexpected error occurred');
    }
  },

  async refreshToken(refreshToken: string): Promise<RefreshTokenResponse> {
    try {
      const response = await axios.post<RefreshTokenResponse>(
        urls.auth.refresh,
        { refreshToken },
        {
          headers: {
            'Content-Type': 'application/json',
            accept: 'application/json',
          },
        }
      );
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status || 500;
        const message =
          error.response?.data?.message ||
          error.message ||
          'Token refresh failed';
        const errorDetail = error.response?.data?.error;
        throw new ApiError(status, message, errorDetail);
      }
      throw new ApiError(500, 'An unexpected error occurred');
    }
  },
};
