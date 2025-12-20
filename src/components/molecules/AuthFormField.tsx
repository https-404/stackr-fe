import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { LucideIcon } from 'lucide-react';
import { forwardRef } from 'react';

interface AuthFormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  type?: string;
  placeholder?: string;
  icon?: LucideIcon;
  error?: string;
  required?: boolean;
}

export const AuthFormField = forwardRef<HTMLInputElement, AuthFormFieldProps>(
  ({ label, type = 'text', placeholder, icon: Icon, error, required, ...props }, ref) => {
    return (
      <div className="space-y-2">
        <Label htmlFor={label.toLowerCase().replace(/\s+/g, '-')} className="text-sm font-medium">
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </Label>
        <div className="relative">
          {Icon && (
            <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          )}
          <Input
            ref={ref}
            id={label.toLowerCase().replace(/\s+/g, '-')}
            type={type}
            placeholder={placeholder}
            className={`${Icon ? 'pl-10' : ''} transition-all focus:ring-2 focus:ring-primary/50`}
            {...props}
          />
        </div>
        {error && (
          <p className="text-sm text-destructive animate-in fade-in duration-200">{error}</p>
        )}
      </div>
    );
  }
);

AuthFormField.displayName = 'AuthFormField';

