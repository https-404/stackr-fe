import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { AuthLayout } from '@/components/templates/AuthLayout';
import { CompleteProfileForm } from '@/components/organisms/CompleteProfileForm';
import { profileApi } from '@/lib/api/profile';
import { useAuthStore } from '@/stores/useAuthStore';
import type { UserWithProfile } from '@/types/profile';

export const CompleteProfilePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuthStore();
  const [user, setUser] = useState<UserWithProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchUser = async () => {
      try {
        setIsLoading(true);
        const response = await profileApi.getMe();
        setUser(response.data);
      } catch (error) {
        console.error('Failed to fetch user:', error);
        setError('Failed to load profile. Please try again.');
        // If unauthorized, logout and redirect
        if (error instanceof Error && error.message.includes('Unauthorized')) {
          logout();
          navigate('/login');
        }
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [isAuthenticated, navigate, logout]);

  const handleSubmit = async (data: {
    username: string;
    firstName: string;
    lastName: string;
    tagline?: string;
    bio?: string;
    avatar?: File;
  }) => {
    try {
      setIsSubmitting(true);
      setError(null);

      await profileApi.updateProfile({
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName,
        tagline: data.tagline,
        bio: data.bio,
        avatar: data.avatar,
      });

      // Redirect to games selection after successful profile update
      navigate('/select-games');
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to update profile';
      setError(errorMessage);
      throw error;
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <AuthLayout title="Complete your Profile">
        <div className="flex items-center justify-center py-8">
          <div className="text-muted-foreground">Loading...</div>
        </div>
      </AuthLayout>
    );
  }

  if (!user) {
    return (
      <AuthLayout title="Complete your Profile">
        <div className="flex items-center justify-center py-8">
          <div className="text-destructive">
            {error || 'Failed to load profile'}
          </div>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Complete your Profile"
      subtitle="Let's set up your gaming profile"
    >
      <CompleteProfileForm
        user={user}
        onSubmit={handleSubmit}
        isLoading={isSubmitting}
        error={error}
      />
    </AuthLayout>
  );
};

