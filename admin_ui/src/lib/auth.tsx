'use client';
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { api } from './api';
import { useRouter } from 'next/navigation';

interface User {
  userId: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !!localStorage.getItem('token');
  });
  const router = useRouter();

  useEffect(() => {
    const token =
      typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token) {
      api.setToken(token);
      api
        .get<{ data: User }>('/auth/me')
        .then((res) => {
          setUser(res.data);
          setLoading(false);
        })
        .catch(() => {
          api.clearToken();
          setLoading(false);
        });
    }
  }, []);

  const login = async (username: string, password: string) => {
    const res = await api.post<{
      data: {
        token: string;
        userId: number;
        username: string;
        firstName: string;
        lastName: string;
        email: string;
        role: string;
      };
    }>('/auth/login', { username, password });
    api.setToken(res.data.token);
    setUser({
      userId: res.data.userId,
      username: res.data.username,
      firstName: res.data.firstName,
      lastName: res.data.lastName,
      email: res.data.email,
      role: res.data.role,
    });
    router.push('/');
  };

  const logout = () => {
    api.clearToken();
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
