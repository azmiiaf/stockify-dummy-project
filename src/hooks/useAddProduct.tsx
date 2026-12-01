import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { addProduct } from "../api/products";
import type { AddProductPayload, Product, ProductResponse } from "../types/product";

export const useAddProduct = () => {
  const queryClient = useQueryClient();

  return useMutation<Product, AxiosError, AddProductPayload>({
    mutationFn: addProduct,
    onSuccess: (newProduct) => {
      queryClient.setQueryData<ProductResponse>(["products"], (oldData) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          products: [newProduct, ...oldData.products],
          total: oldData.total + 1,
        };
      });
    },
  });
};
