import { useQuery } from "@tanstack/react-query";
import {
  getProducts,
  getProductById,
  searchProducts,
} from "../api/products";

// 🔹 GET ALL PRODUCTS (pagination)
export const useProducts = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ["products", page],
    queryFn: async () => {
      const res = await getProducts({ page, limit });
      return res.data?.data;
    },
  });
};

// 🔹 GET SINGLE PRODUCT
export const useProduct = (id: string) => {
  return useQuery({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await getProductById(id);
      return res.data;
    },
    enabled: !!id,
  });
};

// 🔹 SEARCH PRODUCTS (for homepage suggestions)
export const useSearchProducts = (query: string) => {
  return useQuery({
    queryKey: ["search-products", query],
    queryFn: async () => {
      const res = await searchProducts(query);
      return res.data?.data;
    },
    enabled: !!query, // only run when user types
    staleTime: 1000 * 60 * 2, // cache for 2 mins (optional optimization)
  });
};