-- Function to add points to a user's profile
-- This function will now create a profile if it doesn't exist
CREATE OR REPLACE FUNCTION add_points_to_profile(points_to_add INT)
RETURNS void
AS $$
BEGIN
  INSERT INTO public.profiles (id, username, avatar_url, points)
  SELECT id, raw_user_meta_data->>'full_name', raw_user_meta_data->>'avatar_url', points_to_add
  FROM auth.users
  WHERE id = auth.uid()
  ON CONFLICT (id)
  DO UPDATE SET points = profiles.points + points_to_add;
END;
$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get a user's points from their profile
AS $
DECLARE
  user_points INT;
BEGIN
  SELECT points INTO user_points FROM public.profiles WHERE id = auth.uid();
  RETURN user_points;
END;
$ LANGUAGE plpgsql;