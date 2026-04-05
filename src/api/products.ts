import { api } from "./client";

// 🔹 GET ALL PRODUCTS
export const getProducts = (params?: {
  page?: number;
  limit?: number;
}) =>
  api.get("/table/products", {
    params,
  });

// 🔹 GET SINGLE PRODUCT
export const getProductById = (id: string) =>
  api.get(`/table/products/${id}`);

// 🔹 SEARCH PRODUCTS (homepage suggestions)
export const searchProducts = (query: string) =>
  api.get("/table/products", {
    params: {
      search: query,
      limit: 10, // keep it small for fast UI
    },
  });