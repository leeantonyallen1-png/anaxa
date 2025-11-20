import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { trpc } from '@/lib/trpc';

interface User {
  id: number;
  email: string | null;
  name: string | null;
  createdAt: Date;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Get current user on mount
  const { data: currentUser, isLoading, refetch } = trpc.user.getCurrentUser.useQuery(undefined, {
    retry: false,
  });

  const loginMutation = trpc.user.login.useMutation();
  const signupMutation = trpc.user.signup.useMutation();
  const logoutMutation = trpc.user.logout.useMutation();

  useEffect(() => {
    if (!isLoading) {
      setUser(currentUser || null);
      setLoading(false);
    }
  }, [currentUser, isLoading]);

  const login = async (email: string, password: string) => {
    try {
      setError(null);
      const result = await loginMutation.mutateAsync({ email, password });
      setUser(result.user);
      await refetch();
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const signup = async (email: string, password: string, name?: string) => {
    try {
      setError(null);
      const result = await signupMutation.mutateAsync({ email, password, name });
      setUser(result.user);
      await refetch();
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const logout = async () => {
    try {
      setError(null);
      await logoutMutation.mutateAsync();
      setUser(null);
      await refetch();
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const value = {
    user,
    loading,
    error,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
