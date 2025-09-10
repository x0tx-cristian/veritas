import { Button } from '@/components/ui/button';
import { supabase } from '@/config/supabaseClient';

export const LoginButton = () => {
  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });
  };

  return <Button onClick={handleLogin}>Login / Registrarse</Button>;
};