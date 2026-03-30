// src/api/auth.ts
import { api } from "./client";

export const loginUser = (data: { email: string; password: string }) =>
  api.post("/auth/login", data);

export const registerUser = (data: { email: string; password: string }) =>
  api.post("/auth/register", data);