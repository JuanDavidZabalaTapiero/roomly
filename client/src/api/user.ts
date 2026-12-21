import { request } from "./api";
import type { User, UserPage } from "../types/user";

type LoginInput = {
  email: string;
  password: string;
};

type TokenResponse = {
  access_token: string;
  token_type: "bearer";
};

type CreateUserInput = {
  name: string;
  email: string;
  password: string;
};

type UpdateUserInput = {
  name: string;
  email: string;
  role: User["role"];
};

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FUNCIONES SIN ACCESS TOKEN
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function loginUser(credentials: LoginInput): Promise<TokenResponse> {
  return request<TokenResponse>("/api/users/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
}

export function createUser(user: CreateUserInput): Promise<User> {
  return request<User>("/api/users/", {
    method: "POST",
    body: JSON.stringify(user),
  });
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FUNCIONES CON ACCESS TOKEN
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export function getMe(accessToken: string): Promise<User> {
  return request<User>("/api/users/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

export function getAllUsers(accessToken: string): Promise<User[]> {
  return request<User[]>("/api/users/", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

export function getUsersPage(
  accessToken: string,
  page: number,
  pageSize: number,
): Promise<UserPage> {
  const params = new URLSearchParams({
    page: String(page),
    page_size: String(pageSize),
  });

  return request<UserPage>(`/api/users/paginated?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

export function getUser(id: number, accessToken: string): Promise<User> {
  return request<User>(`/api/users/${id}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}

export function updateUser(
  id: number,
  user: UpdateUserInput,
  accessToken: string,
): Promise<User> {
  return request<User>(`/api/users/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(user),
  });
}

export function deleteUser(id: number, accessToken: string): Promise<void> {
  return request<void>(`/api/users/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
}
