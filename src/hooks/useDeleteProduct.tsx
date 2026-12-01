import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { deleteProduct } from "../api/products";
import type { DeletedProduct, ProductResponse } from "../types/product";

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation<DeletedProduct, AxiosError, number>({
    mutationFn: deleteProduct,
    onSuccess: (_deletedProduct, id) => {
      queryClient.setQueryData<ProductResponse>(["products"], (oldData) => {
        if (!oldData) return oldData;
        const filtered = oldData.products.filter((item) => item.id !== id);
        return {
          ...oldData,
          products: filtered,
          total: Math.max(0, oldData.total - 1),
        };
      });
      queryClient.removeQueries({ queryKey: ["product", id] });
      queryClient.invalidateQueries({
        queryKey: ["products"],
        refetchType: "none",
      });
    },
  });
};
