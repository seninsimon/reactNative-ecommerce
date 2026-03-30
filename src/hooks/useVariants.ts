import { useQuery } from "@tanstack/react-query";
import { getVariants } from "../api/variants";

export const useVariants = (productId?: string) => {
  return useQuery({
    queryKey: ["variants", productId],
    queryFn: async () => {
      const res = await getVariants({
        product: productId,
      });

      return res.data.data;
    },
    enabled: !!productId,
  });
};