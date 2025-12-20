import { useState, useRef } from 'react';
import { User, Mail, Image as ImageIcon, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AuthFormField } from '@/components/molecules/AuthFormField';
import { AlertCircle } from 'lucide-react';
import type { UserWithProfile } from '@/types/profile';
import { compressImage } from '@/lib/utils/imageCompression';

interface CompleteProfileFormProps {
  user: UserWithProfile;
  onSubmit: (data: {
    username: string;
    firstName: string;
    lastName: string;
    tagline?: string;
    bio?: string;
    avatar?: File;
  }) => Promise<void>;
  isLoading?: boolean;
  error?: string | null;
}

export const CompleteProfileForm = ({
  user,
  onSubmit,
  isLoading = false,
  error: apiError,
}: CompleteProfileFormProps) => {
  const [username, setUsername] = useState(user.profile.username || '');
  const [firstName, setFirstName] = useState(user.profile.firstName || '');
  const [lastName, setLastName] = useState(user.profile.lastName || '');
  const [tagline, setTagline] = useState(user.profile.tagline || '');
  const [bio, setBio] = useState(user.profile.bio || '');
  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(
    user.profile.avatarUrl
  );
  const [errors, setErrors] = useState<{
    username?: string;
    firstName?: string;
    lastName?: string;
    avatar?: string;
  }>({});
  const [isCompressing, setIsCompressing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validate = () => {
    const newErrors: {
      username?: string;
      firstName?: string;
      lastName?: string;
      avatar?: string;
    } = {};

    if (!username.trim()) {
      newErrors.username = 'Username is required';
    } else if (username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      newErrors.username = 'Username can only contain letters, numbers, and underscores';
    }

    if (!firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check file type
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({
        ...prev,
        avatar: 'Please select an image file',
      }));
      return;
    }

    // Check file size (before compression)
    if (file.size > 2 * 1024 * 1024) {
      // 2MB limit before compression
      setErrors((prev) => ({
        ...prev,
        avatar: 'Image is too large. Please select a smaller image.',
      }));
      return;
    }

    setIsCompressing(true);
    setErrors((prev) => ({ ...prev, avatar: undefined }));

    try {
      const compressedFile = await compressImage(file, 512, 0.8);
      setAvatar(compressedFile);

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatarPreview(e.target?.result as string);
      };
      reader.readAsDataURL(compressedFile);
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        avatar: error instanceof Error ? error.message : 'Failed to process image',
      }));
    } finally {
      setIsCompressing(false);
    }
  };

  const handleRemoveAvatar = () => {
    setAvatar(null);
    setAvatarPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await onSubmit({
        username: username.trim(),
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        tagline: tagline.trim() || undefined,
        bio: bio.trim() || undefined,
        avatar: avatar || undefined,
      });
    } catch (error) {
      console.error('Profile update error:', error);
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
        {/* Avatar Upload */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Profile Picture</label>
          <div className="flex items-center gap-4">
            <div className="relative">
              {avatarPreview ? (
                <div className="relative">
                  <img
                    src={avatarPreview}
                    alt="Avatar preview"
                    className="w-20 h-20 rounded-full object-cover border-2 border-border"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveAvatar}
                    className="absolute -top-2 -right-2 p-1 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <div className="w-20 h-20 rounded-full bg-muted border-2 border-border flex items-center justify-center">
                  <ImageIcon className="h-8 w-8 text-muted-foreground" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
                id="avatar-upload"
                disabled={isCompressing}
              />
              <label
                htmlFor="avatar-upload"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-background hover:bg-accent cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ImageIcon className="h-4 w-4" />
                {isCompressing ? 'Compressing...' : avatar ? 'Change Photo' : 'Upload Photo'}
              </label>
              {errors.avatar && (
                <p className="text-sm text-destructive mt-1">{errors.avatar}</p>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                Max 512KB. Image will be automatically compressed.
              </p>
            </div>
          </div>
        </div>

        {/* Email (read-only) */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Email</label>
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-muted/50 text-muted-foreground">
            <Mail className="h-4 w-4" />
            <span>{user.email}</span>
          </div>
          <p className="text-xs text-muted-foreground">Email cannot be changed</p>
        </div>

        {/* Username */}
        <AuthFormField
          label="Username"
          type="text"
          placeholder="Choose a unique username"
          icon={User}
          value={username}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setUsername(e.target.value.toLowerCase().replace(/\s+/g, ''))
          }
          error={errors.username}
          required
        />

        {/* First Name */}
        <AuthFormField
          label="First Name"
          type="text"
          placeholder="Enter your first name"
          value={firstName}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setFirstName(e.target.value)
          }
          error={errors.firstName}
          required
        />

        {/* Last Name */}
        <AuthFormField
          label="Last Name"
          type="text"
          placeholder="Enter your last name"
          value={lastName}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setLastName(e.target.value)
          }
          error={errors.lastName}
          required
        />

        {/* Tagline */}
        <AuthFormField
          label="Tagline"
          type="text"
          placeholder="A short tagline about yourself"
          value={tagline}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setTagline(e.target.value)
          }
        />

        {/* Bio */}
        <div className="space-y-2">
          <label className="text-sm font-medium">Bio</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell us about yourself..."
            rows={4}
            className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
          />
        </div>
      </div>

      <Button
        type="submit"
        className="w-full h-11 text-base font-semibold bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 shadow-lg hover:shadow-xl"
        disabled={isLoading || isCompressing}
      >
        {isLoading ? 'Saving...' : 'Next'}
      </Button>
    </form>
  );
};

