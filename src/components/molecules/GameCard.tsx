import { Check } from 'lucide-react';
import type { Game } from '@/types/game';

interface GameCardProps {
  game: Game;
  isSelected: boolean;
  onToggle: (gameId: string) => void;
}

export const GameCard = ({ game, isSelected, onToggle }: GameCardProps) => {
  return (
    <button
      type="button"
      onClick={() => onToggle(game.id)}
      className={`relative w-full p-4 rounded-lg border-2 transition-all duration-200 text-left group ${
        isSelected
          ? 'border-primary bg-primary/10 shadow-lg scale-[1.02]'
          : 'border-border bg-card hover:border-primary/50 hover:bg-accent/50'
      }`}
    >
      {isSelected && (
        <div className="absolute top-2 right-2 p-1 rounded-full bg-primary text-primary-foreground">
          <Check className="h-4 w-4" />
        </div>
      )}
      
      <div className="flex items-start gap-4">
        {game.imageUrl ? (
          <img
            src={game.imageUrl}
            alt={game.title}
            className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
          />
        ) : (
          <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">🎮</span>
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base mb-1 group-hover:text-primary transition-colors">
            {game.title}
          </h3>
          {game.description && (
            <p className="text-sm text-muted-foreground line-clamp-2">
              {game.description}
            </p>
          )}
          {game.genre && (
            <span className="inline-block mt-2 px-2 py-1 text-xs rounded bg-muted text-muted-foreground">
              {game.genre}
            </span>
          )}
        </div>
      </div>
    </button>
  );
};

