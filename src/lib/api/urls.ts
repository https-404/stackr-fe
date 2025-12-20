const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:3001';

export const urls = {
  auth: {
    register: `${BASE_URL}/iam/register`,
    login: `${BASE_URL}/iam/login`,
    refresh: `${BASE_URL}/iam/refresh`,
    me: `${BASE_URL}/iam/me`,
    profile: `${BASE_URL}/iam/profile`,
  },
  games: {
    list: `${BASE_URL}/games`,
    myGames: `${BASE_URL}/games/my-games`,
  },
} as const;

