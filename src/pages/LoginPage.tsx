import { useEffect } from 'react';
import { AuthLayout } from '@/components/templates/AuthLayout';
import { LoginForm } from '@/components/organisms/LoginForm';
import { useNavigate } from 'react-router';
import { useAuthStore } from '@/stores/useAuthStore';
import { profileApi } from '@/lib/api/profile';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isLoading, error, clearError, isAuthenticated, user } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      checkProfileAndRedirect();
    }
  }, [isAuthenticated, user]);

  const checkProfileAndRedirect = async () => {
    try {
      const response = await profileApi.getMe();
      const profile = response.data.profile;
      
      // If username is null, redirect to complete profile
      if (!profile.username) {
        navigate('/complete-profile');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Failed to check profile:', error);
      // If we can't check profile, just go to dashboard
      navigate('/dashboard');
    }
  };

  useEffect(() => {
    return () => {
      clearError();
    };
  }, [clearError]);

  const handleGoogleLogin = () => {
    // TODO: Implement Google OAuth
    console.log('Google login clicked');
  };

  const handleEmailLogin = async (email: string, password: string) => {
    try {
      await login({ email, password });
      // Navigation will be handled by useEffect
    } catch (error) {
      // Error is handled by the store
      console.error('Login failed:', error);
    }
  };

  const handleSwitchToSignUp = () => {
    navigate('/signup');
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Sign in to continue your gaming journey">
      <LoginForm
        onGoogleLogin={handleGoogleLogin}
        onEmailLogin={handleEmailLogin}
        onSwitchToSignUp={handleSwitchToSignUp}
        isLoading={isLoading}
        error={error}
      />
    </AuthLayout>
  );
};

