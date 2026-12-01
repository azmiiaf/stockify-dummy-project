import {useQuery} from '@tanstack/react-query';
import {getProducts} from '../api/products'
import type {ProductResponse} from "../types/product"
import type { AxiosError } from 'axios';

export const useProducts= ()=> {
const {data, isLoading, isError} = useQuery<ProductResponse, AxiosError>({
  queryKey: ['products'],
  queryFn: getProducts,
  staleTime:10000,
  gcTime: 30000
})
return {data, isLoading, isError}
}
