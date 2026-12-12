export type Room = {
  id: number;
  name: string;
  description: string | null;
  capacity: number;
  location: string;
  is_active: boolean;
  created_at: string;
};
