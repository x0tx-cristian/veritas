import { useAuthStore } from '@/store/authStore';
import { supabase } from '@/config/supabaseClient';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useQuery } from '@tanstack/react-query';

const fetchUserPoints = async () => {
  const { data, error } = await supabase.rpc('get_points_from_profile');
  if (error) {
    console.error('Error fetching points', error);
    return 0;
  }
  return data || 0;
};

export const UserProfile = () => {
  const user = useAuthStore((state) => state.session?.user);

  const { data: points } = useQuery({
    queryKey: ['user-points', user?.id],
    queryFn: fetchUserPoints,
    enabled: !!user,
  });

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (!user) return null;

  const displayName = user.user_metadata?.full_name || user.email;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center gap-2">
          <img src={user.user_metadata?.avatar_url} alt="Avatar" className="w-8 h-8 rounded-full" />
          <span className="font-semibold">{displayName}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
        <DropdownMenuItem>Puntos: {points ?? 0}</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Premios</DropdownMenuItem>
        <DropdownMenuItem>Noticias Guardadas</DropdownMenuItem>
        <DropdownMenuItem>Mis Opiniones</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} className="text-red-500 focus:text-red-500">Cerrar Sesión</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};