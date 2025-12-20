import { AuthLayout } from '@/components/templates/AuthLayout';
import { SignUpForm } from '@/components/organisms/SignUpForm';
import { useNavigate } from 'react-router';

export const SignUpPage = () => {
  const navigate = useNavigate();

  const handleGoogleSignUp = () => {
    // TODO: Implement Google OAuth
    console.log('Google sign up clicked');
  };

  const handleEmailSignUp = async (email: string, password: string) => {
    // TODO: Implement email/password sign up
    console.log('Email sign up:', { email, password });
    // Navigate to dashboard after successful sign up
    // navigate('/dashboard');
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
      />
    </AuthLayout>
  );
};

