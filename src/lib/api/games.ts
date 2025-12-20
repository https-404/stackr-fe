import axios from 'axios';
import { apiClient } from './client';
import { urls } from './urls';
import type {
  GamesListParams,
  GamesListResponse,
  AddMyGamesResponse,
} from '@/types/game';
import { ApiError } from './auth';

export const gamesApi = {
  async getGames(params?: GamesListParams): Promise<GamesListResponse> {
    try {
      const queryParams = new URLSearchParams();
      
      if (params?.title) {
        queryParams.append('title', params.title);
      }
      if (params?.page) {
        queryParams.append('page', params.page.toString());
      }
      if (params?.limit) {
        queryParams.append('limit', params.limit.toString());
      }

      const url = queryParams.toString()
        ? `${urls.games.list}?${queryParams.toString()}`
        : urls.games.list;

      const response = await apiClient.get<GamesListResponse>(url);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const status = error.response?.status || 500;
        const message =
          error.response?.data?.message ||
          error.message ||
          'Failed to fetch games';
        const errorDetail = error.response?.data?.error;
        throw new ApiError(status, message, errorDetail);
      }
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(500, 'Failed to fetch games');
    }
  },

  async addMyGames(gameIds: string[]): Promise<AddMyGamesResponse> {
    try {
      const response = await apiClient.post<AddMyGamesResponse>(
        urls.games.myGames,
        { gameIds },
        {
          headers: {
            'Content-Type': 'application/json',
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
          'Failed to add games';
        const errorDetail = error.response?.data?.error;
        throw new ApiError(status, message, errorDetail);
      }
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(500, 'Failed to add games');
    }
  },
};

