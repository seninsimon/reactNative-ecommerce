import { api } from "./client";

export const getAddresses = () => api.get("/address/my");

export const addAddress = (data: any) =>
  api.post("/address/add", data);