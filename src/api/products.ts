import {type AxiosResponse} from 'axios';
import api from './axios';
import type {
  ProductResponse,
  Product,
  AddProductPayload,
  UpdateProductPayload,
  DeletedProduct,
} from '../types/product';

export async function getProducts(): Promise<ProductResponse> {
  const response: AxiosResponse<ProductResponse> = await api.get('/products');

  console.log('HTTP Status: ', response.status)
  return response.data
}

export async function getProductById(id: number): Promise<Product>{
  const response = await api.get(`/products/${id}`);
  const data = response.data ;
  return data;

}

export async function addProduct(payload: AddProductPayload): Promise<Product> {
  const response: AxiosResponse<Product> = await api.post('/products/add', payload);
  return {
    ...response.data,
    images: response.data.images?.length ? response.data.images : (payload.images ?? []),
  };
}

export async function updateProduct(
  id: number,
  payload: UpdateProductPayload,
): Promise<Product> {
  const response: AxiosResponse<Product> = await api.put(`/products/${id}`, payload);
  return {
    ...response.data,
    images: response.data.images?.length ? response.data.images : (payload.images ?? []),
  };
}

export async function deleteProduct(id: number): Promise<DeletedProduct> {
  const response: AxiosResponse<DeletedProduct> = await api.delete(`/products/${id}`);
  return response.data;
}