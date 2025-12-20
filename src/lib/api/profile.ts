import axios from 'axios';
import { apiClient } from './client';
import { urls } from './urls';
import type {
  UserMeResponse,
  UpdateProfileRequest,
  UpdateProfileResponse,
} from '@/types/profile';
import { ApiError } from './auth';

export const profileApi = {
  async getMe(): Promise<UserMeResponse> {
    try {
      const response = await apiClient.get<UserMeResponse>(urls.auth.me);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status || 500;
        const message =
          error.response?.data?.message ||
          error.message ||
          'Failed to fetch user profile';
        const errorDetail = error.response?.data?.error;
        throw new ApiError(status, message, errorDetail);
      }
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(500, 'Failed to fetch user profile');
    }
  },

  async updateProfile(data: UpdateProfileRequest): Promise<UpdateProfileResponse> {
    try {
      const formData = new FormData();

      if (data.username !== undefined) {
        formData.append('username', data.username);
      }
      if (data.firstName !== undefined) {
        formData.append('firstName', data.firstName);
      }
      if (data.lastName !== undefined) {
        formData.append('lastName', data.lastName);
      }
      if (data.tagline !== undefined) {
        formData.append('tagline', data.tagline);
      }
      if (data.bio !== undefined) {
        formData.append('bio', data.bio);
      }
      if (data.avatar) {
        formData.append('avatar', data.avatar);
      }

      const response = await apiClient.patch<UpdateProfileResponse>(
        urls.auth.profile,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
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
          'Failed to update profile';
        const errorDetail = error.response?.data?.error;
        throw new ApiError(status, message, errorDetail);
      }
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(500, 'Failed to update profile');
    }
  },
};

