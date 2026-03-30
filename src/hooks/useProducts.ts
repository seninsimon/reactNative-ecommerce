import { useQuery } from "@tanstack/react-query";
import { getProducts, getProductById } from "../api/products";

export const useProducts = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ["products", page],
    queryFn: async () => {
      const res = await getProducts({ page, limit });
      return res.data?.data;
    },
  });
};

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