import { Button } from '@/components/ui/button';
import type { LucideIcon } from 'lucide-react';

interface SocialButtonProps {
  icon: LucideIcon;
  label: string;
  onClick?: () => void;
  variant?: 'default' | 'outline';
}

export const SocialButton = ({
  icon: Icon,
  label,
  onClick,
  variant = 'outline',
}: SocialButtonProps) => {
  return (
    <Button
      variant={variant}
      onClick={onClick}
      className="w-full relative group overflow-hidden transition-all duration-300 hover:scale-[1.02]"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <Icon className="mr-2 h-5 w-5" />
      <span className="relative z-10">{label}</span>
    </Button>
  );
};

