// Profile Types
export interface Profile {
  username: string | null;
  firstName: string | null;
  lastName: string | null;
  tagline: string | null;
  bio: string | null;
  avatarUrl: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserWithProfile {
  id: string;
  email: string;
  emailVerified: boolean;
  isActive: boolean;
  role: string;
  profile: Profile;
}

export interface UserMeResponse {
  status: number;
  message: string;
  data: UserWithProfile;
}

export interface UpdateProfileRequest {
  username?: string;
  firstName?: string;
  lastName?: string;
  tagline?: string;
  bio?: string;
  avatar?: File;
}

export interface UpdateProfileResponse {
  status: number;
  message: string;
  data: UserWithProfile;
}

