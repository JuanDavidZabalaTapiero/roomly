export type User = {
  id: number;
  name: string;
  email: string;
  role: "user" | "admin";
  created_at: string;
};

export type UserPage = {
  items: User[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
};
