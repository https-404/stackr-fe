import { AuthLayout } from '@/components/templates/AuthLayout';
import { LoginForm } from '@/components/organisms/LoginForm';
import { useNavigate } from 'react-router';

export const LoginPage = () => {
  const navigate = useNavigate();

  const handleGoogleLogin = () => {
    // TODO: Implement Google OAuth
    console.log('Google login clicked');
  };

  const handleEmailLogin = async (email: string, password: string) => {
    // TODO: Implement email/password login
    console.log('Email login:', { email, password });
    // Navigate to dashboard after successful login
    // navigate('/dashboard');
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
      />
    </AuthLayout>
  );
};

