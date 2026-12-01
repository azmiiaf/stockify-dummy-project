import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { updateProduct } from "../api/products";
import type {
  Product,
  ProductResponse,
  UpdateProductPayload,
} from "../types/product";

interface UpdateProductVariables {
  id: number;
  payload: UpdateProductPayload;
}

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation<Product, AxiosError, UpdateProductVariables>({
    mutationFn: ({ id, payload }) => updateProduct(id, payload),
    onSuccess: (updatedProduct, variables) => {
      queryClient.setQueryData<Product>(
        ["product", variables.id],
        updatedProduct,
      );
      queryClient.setQueryData<ProductResponse>(["products"], (oldData) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          products: oldData.products.map((item) =>
            item.id === variables.id ? { ...item, ...updatedProduct } : item,
          ),
        };
      });
      queryClient.invalidateQueries({
        queryKey: ["products"],
        refetchType: "none",
      });
    },
  });
};
