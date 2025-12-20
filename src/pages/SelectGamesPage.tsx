import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { AuthLayout } from '@/components/templates/AuthLayout';
import { GameSelection } from '@/components/organisms/GameSelection';
import { gamesApi } from '@/lib/api/games';
import { useAuthStore } from '@/stores/useAuthStore';
import type { Game } from '@/types/game';

export const SelectGamesPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuthStore();
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGameIds, setSelectedGameIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    fetchGames(1, searchQuery);
  }, [isAuthenticated, navigate]);

  const fetchGames = async (page: number, title?: string) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await gamesApi.getGames({
        title: title || undefined,
        page,
        limit: 10,
      });
      
      // Extract games from nested data structure
      setGames(response.data.data);
      setTotalPages(response.data.totalPages);
      setCurrentPage(response.data.page);
    } catch (error) {
      console.error('Failed to fetch games:', error);
      setError('Failed to load games. Please try again.');
      if (error instanceof Error && error.message.includes('Unauthorized')) {
        logout();
        navigate('/login');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
    fetchGames(1, query);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchGames(page, searchQuery || undefined);
  };

  const handleToggleGame = (gameId: string) => {
    setSelectedGameIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(gameId)) {
        newSet.delete(gameId);
      } else {
        newSet.add(gameId);
      }
      return newSet;
    });
  };

  const handleComplete = async () => {
    if (selectedGameIds.size === 0) return;

    try {
      setIsSubmitting(true);
      setError(null);
      await gamesApi.addMyGames(Array.from(selectedGameIds));
      navigate('/dashboard');
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to save games';
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Select All the Games you Play"
      subtitle="Choose the games you want to find teammates for"
    >
      <GameSelection
        games={games}
        selectedGameIds={selectedGameIds}
        onToggleGame={handleToggleGame}
        onSearch={handleSearch}
        isLoading={isLoading}
        error={error}
        onComplete={handleComplete}
        isSubmitting={isSubmitting}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </AuthLayout>
  );
};
