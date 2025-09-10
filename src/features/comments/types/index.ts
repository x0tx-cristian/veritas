export interface Comment {
  id: number;
  content: string;
  created_at: string;
  user_id: string;
  username: string;
  avatar_url: string | null;
}
