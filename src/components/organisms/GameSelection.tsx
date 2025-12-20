import { useState, useEffect, useRef } from 'react';
import { Search, Loader2, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { GameCard } from '@/components/molecules/GameCard';
import type { Game } from '@/types/game';

interface GameSelectionProps {
  games: Game[];
  selectedGameIds: Set<string>;
  onToggleGame: (gameId: string) => void;
  onSearch: (query: string) => void;
  isLoading?: boolean;
  error?: string | null;
  onComplete: () => void;
  isSubmitting?: boolean;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const GameSelection = ({
  games,
  selectedGameIds,
  onToggleGame,
  onSearch,
  isLoading = false,
  error: apiError,
  onComplete,
  isSubmitting = false,
  currentPage,
  totalPages,
  onPageChange,
}: GameSelectionProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const debounceTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);

    // Clear existing timeout
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    // Only search if query is not empty
    if (value.trim() === '') {
      // Reset to first page with no search
      onSearch('');
      return;
    }

    // Debounce search
    debounceTimeoutRef.current = setTimeout(() => {
      onSearch(value);
    }, 500);
  };

  useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pages = [];
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <Button
          key={i}
          variant={i === currentPage ? 'default' : 'outline'}
          size="sm"
          onClick={() => onPageChange(i)}
          className="min-w-[40px]"
        >
          {i}
        </Button>
      );
    }

    return (
      <div className="flex items-center justify-center gap-2 mt-6">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        {startPage > 1 && (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(1)}
              className="min-w-[40px]"
            >
              1
            </Button>
            {startPage > 2 && <span className="px-2">...</span>}
          </>
        )}
        {pages}
        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && <span className="px-2">...</span>}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(totalPages)}
              className="min-w-[40px]"
            >
              {totalPages}
            </Button>
          </>
        )}
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {apiError && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm animate-in fade-in">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{apiError}</span>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search games (optional)..."
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        </div>
      )}

      {/* Games Grid */}
      {!isLoading && games.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p>No games found. Try a different search or check another page.</p>
        </div>
      )}

      {!isLoading && games.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2">
            {games.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                isSelected={selectedGameIds.has(game.id)}
                onToggle={onToggleGame}
              />
            ))}
          </div>

          {/* Pagination */}
          {renderPagination()}

          {/* Selection Summary and Complete Button */}
          <div className="flex items-center justify-between pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              {selectedGameIds.size} game{selectedGameIds.size !== 1 ? 's' : ''} selected
            </p>
            <Button
              onClick={onComplete}
              disabled={selectedGameIds.size === 0 || isSubmitting}
              className="h-11 px-8 text-base font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              {isSubmitting ? 'Saving...' : 'Complete'}
            </Button>
          </div>
        </>
      )}
    </div>
  );
};
