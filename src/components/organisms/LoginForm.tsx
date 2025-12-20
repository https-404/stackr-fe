import { useState } from 'react';
import { Mail, Lock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { AuthFormField } from '@/components/molecules/AuthFormField';
import { SocialButton } from '@/components/molecules/SocialButton';
import { Chrome } from 'lucide-react';

interface LoginFormProps {
  onSwitchToSignUp?: () => void;
  onGoogleLogin?: () => void;
  onEmailLogin?: (email: string, password: string) => void;
  isLoading?: boolean;
  error?: string | null;
}

export const LoginForm = ({
  onSwitchToSignUp,
  onGoogleLogin,
  onEmailLogin,
  isLoading = false,
  error: apiError,
}: LoginFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await onEmailLogin?.(email, password);
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {apiError && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-sm animate-in fade-in">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>{apiError}</span>
        </div>
      )}
      <div className="space-y-4">
        <AuthFormField
          label="Email"
          type="email"
          placeholder="player@example.com"
          icon={Mail}
          value={email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
          error={errors.email}
          required
        />
        <AuthFormField
          label="Password"
          type="password"
          placeholder="Enter your password"
          icon={Lock}
          value={password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
          error={errors.password}
          required
        />
      </div>

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center space-x-2 cursor-pointer group">
          <input
            type="checkbox"
            className="rounded border-border accent-primary cursor-pointer"
          />
          <span className="text-muted-foreground group-hover:text-foreground transition-colors">
            Remember me
          </span>
        </label>
        <button
          type="button"
          className="text-primary hover:underline transition-all"
        >
          Forgot password?
        </button>
      </div>

      <Button
        type="submit"
        className="w-full h-11 text-base font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 shadow-lg hover:shadow-xl"
        disabled={isLoading}
      >
        {isLoading ? 'Signing in...' : 'Sign In'}
      </Button>

      <div className="relative">
        <Separator className="my-4" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="bg-background px-4 text-sm text-muted-foreground">OR</span>
        </div>
      </div>

      <SocialButton
        icon={Chrome}
        label="Continue with Google"
        onClick={onGoogleLogin}
        variant="outline"
      />

      <div className="text-center text-sm">
        <span className="text-muted-foreground">Don't have an account? </span>
        <button
          type="button"
          onClick={onSwitchToSignUp}
          className="text-primary font-semibold hover:underline transition-all"
        >
          Sign up
        </button>
      </div>
    </form>
  );
};

