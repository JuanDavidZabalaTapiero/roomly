export type Room = {
  id: number;
  name: string;
  description: string | null;
  capacity: number;
  location: string;
  is_active: boolean;
  created_at: string;
};

export type RoomPage = {
  items: Room[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
};
