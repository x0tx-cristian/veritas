
import { Link } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { LoginButton } from '@/features/auth/components/LoginButton';
import { UserProfile } from '@/features/auth/components/UserProfile';

export const Header = () => {
  const session = useAuthStore((state) => state.session);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600">Veritas</Link>
        <div>{session ? <UserProfile /> : <LoginButton />}</div>
      </nav>
    </header>
  );
};