-- Revert the changes made for the user_points table

-- Drop the RPC function to add points
DROP FUNCTION IF EXISTS public.add_user_points(points_to_add INT);

-- Drop the RPC function to get points
DROP FUNCTION IF EXISTS public.get_user_points();

-- Drop the user_points table
DROP TABLE IF EXISTS public.user_points;
