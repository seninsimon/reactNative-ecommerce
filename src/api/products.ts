import { api } from "./client";

// GET ALL PRODUCTS
export const getProducts = (params?: {
  page?: number;
  limit?: number;
}) =>
  api.get("/table/products", {
    params,
  });

// GET SINGLE PRODUCT
export const getProductById = (id: string) =>
  api.get(`/table/products/${id}`);