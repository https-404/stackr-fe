import { useEffect } from 'react';
import { AuthLayout } from '@/components/templates/AuthLayout';
import { SignUpForm } from '@/components/organisms/SignUpForm';
import { useNavigate } from 'react-router';
import { useAuthStore } from '@/stores/useAuthStore';

export const SignUpPage = () => {
  const navigate = useNavigate();
  const { register, isLoading, error, clearError, isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      // After registration, always redirect to complete profile
      navigate('/complete-profile');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    return () => {
      clearError();
    };
  }, [clearError]);

  const handleGoogleSignUp = () => {
    // TODO: Implement Google OAuth
    console.log('Google sign up clicked');
  };

  const handleEmailSignUp = async (email: string, password: string) => {
    try {
      await register({ email, password });
      // Navigation will be handled by useEffect
    } catch (error) {
      // Error is handled by the store
      console.error('Registration failed:', error);
    }
  };

  const handleSwitchToSignIn = () => {
    navigate('/login');
  };

  return (
    <AuthLayout title="Join Stackr" subtitle="Create your account and start finding your squad">
      <SignUpForm
        onGoogleSignUp={handleGoogleSignUp}
        onEmailSignUp={handleEmailSignUp}
        onSwitchToSignIn={handleSwitchToSignIn}
        isLoading={isLoading}
        error={error}
      />
    </AuthLayout>
  );
};

