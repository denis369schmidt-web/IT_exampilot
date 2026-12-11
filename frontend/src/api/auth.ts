import { api } from "./client";
import { User } from "../types";
import { demoStore, isDemoMode } from "./demoStore";

export async function register(input: {
  email: string;
  password: string;
  name?: string;
}) {
  if (isDemoMode) return demoStore.login();
  const response = await api.post<{ user: User; token: string }>("/auth/register", input);
  return response.data;
}

export async function login(input: { email: string; password: string }) {
  if (isDemoMode) return demoStore.login();
  const response = await api.post<{ user: User; token: string }>("/auth/login", input);
  return response.data;
}

export async function me() {
  if (isDemoMode) return demoStore.login().user;
  const response = await api.get<{ user: User }>("/auth/me");
  return response.data.user;
}
