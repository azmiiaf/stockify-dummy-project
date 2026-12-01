export interface Product {
  id: number;
  title: string,
  price: number,
  stock: number,
  images: string[],
  category:string
}
export interface ProductResponse {
  products: Product[],
  total: number,
  skip: number,
  limit: number
}

export interface AddProductPayload {
  title: string;
  price: number;
  stock: number;
  category: string;
  images?: string[];
}

export type UpdateProductPayload = Partial<AddProductPayload>;

export interface DeletedProduct extends Product {
  isDeleted?: boolean;
  deletedOn?: string;
}

