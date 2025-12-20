// API Request Types
export interface RegisterRequest {
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

// API Response Types
export interface User {
  id: string;
  email: string;
  emailVerified: boolean;
  isActive: boolean;
  role: string;
  profile?: {
    username: string | null;
    firstName: string | null;
    lastName: string | null;
    tagline: string | null;
    bio: string | null;
    avatarUrl: string | null;
  };
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponse {
  status: number;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
    user: User;
  };
}

export interface RefreshTokenResponse {
  status: number;
  message: string;
  data: {
    accessToken: string;
  };
}

export interface ApiError {
  status: number;
  message: string;
  error?: string;
}

// Store Types
export interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

