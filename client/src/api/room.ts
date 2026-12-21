import { request } from "./api";
import type { Room, RoomPage } from "../types/room";

type CreateRoomInput = {
  name: string;
  description?: string | null;
  capacity: number;
  location: string;
};

type UpdateRoomInput = {
  name: string;
  description: string | null;
  capacity: number;
  location: string;
  is_active: boolean;
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FUNCIONES SIN ACCESS TOKEN
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function getAvailableRooms(): Promise<Room[]> {
  return request<Room[]>("/api/rooms/");
}

export function getRoom(id: number): Promise<Room> {
  return request<Room>(`/api/rooms/${id}`);
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FUNCIONES CON ACCESS TOKEN
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function getAllRooms(accessToken: string): Promise<Room[]> {
  return request<Room[]>("/api/rooms/admin/all", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

export function getRoomsPage(
  accessToken: string,
  page: number,
  pageSize: number,
): Promise<RoomPage> {
  const params = new URLSearchParams({
    page: String(page),
    page_size: String(pageSize),
  });

  return request<RoomPage>(`/api/rooms/admin/paginated?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

export function createRoom(
  room: CreateRoomInput,
  accessToken: string,
): Promise<Room> {
  return request<Room>("/api/rooms/", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(room),
  });
}

export function updateRoom(
  id: number,
  room: UpdateRoomInput,
  accessToken: string,
): Promise<Room> {
  return request<Room>(`/api/rooms/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(room),
  });
}

export function deleteRoom(id: number, accessToken: string): Promise<void> {
  return request<void>(`/api/rooms/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}
