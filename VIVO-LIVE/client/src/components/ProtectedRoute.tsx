import { ReactNode } from 'react';
import { Redirect } from 'wouter';
import { useAuth } from '@/contexts/AuthContext';
import { Crown } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, supabaseUser, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-black">
        <div className="glass-card rounded-2xl p-8">
          <div className="animate-pulse flex flex-col items-center">
            <Crown className="h-12 w-12 mb-4 text-primary" />
            <p className="text-white">جاري التحميل...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!supabaseUser) {
    return <Redirect to="/login" />;
  }

  if (supabaseUser && !user) {
    return <Redirect to="/avatar-selection" />;
  }

  return <>{children}</>;
}
