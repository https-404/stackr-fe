// Game Types
export interface Game {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  genre?: string;
  platform?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface GamesListParams {
  title?: string;
  page?: number;
  limit?: number;
}

export interface GamesListResponse {
  status: number;
  message: string;
  data: {
    data: Game[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface AddMyGamesRequest {
  gameIds: string[];
}

export interface UserGame {
  id: string;
  userId: string;
  gameId: string;
  createdAt: string;
}

export interface AddMyGamesResponse {
  status: number;
  message: string;
  data: UserGame[];
}

