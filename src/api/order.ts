import { api } from "./client";

export const createOrder = (data: any) =>
  api.post("/orders/create", data);