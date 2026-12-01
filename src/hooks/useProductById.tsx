import {useQuery} from "@tanstack/react-query";
import { getProductById } from "../api/products";
import type { Product } from "../types/product";
import type { AxiosError } from "axios";

export const useProductById = (id: number) => {
const {data, isLoading, isError,error} = useQuery<Product, AxiosError>({
  queryKey:['product', id],
  queryFn: () => getProductById(id),
})
return {data, isLoading, isError,error}
}