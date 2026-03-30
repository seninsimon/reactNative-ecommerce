import { api } from "./client";

// GET ALL VARIANTS
export const getVariants = (params?: any) =>
  api.get("/table/variants", { params });