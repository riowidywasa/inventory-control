import type { IApiResponse } from ".";
import api from ".";
export interface IProduct {
  id: number;
  name: string;
  price: number;
  stock: number;
}

interface IProductReq {
  name: string;
  stock: number;
  price: number;
}

export const productApi = async (
  page: number,
  per_page: number
): Promise<IApiResponse<IProduct[]>> => {
  const res = await api.get(`/products?page=${page}&per_page=${per_page}`);
  return res.data;
};

export const productCreateApi = async (body: IProductReq): Promise<IApiResponse<IProduct>> => {
  const res = await api.post(`/products`, body);
  return res.data;
};

export const productSellApi = async (
  id: number,
  quantity: number
): Promise<IApiResponse<IProduct>> => {
  const res = await api.post(`/products/${id}/sell`, quantity);
  return res.data;
};
