import { api } from "./client";

// GET ALL CATEGORIES
export const getCategories = () =>
  api.get("/table/categories");