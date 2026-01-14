import axios from "axios";

export interface IApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
  meta?: IMeta;
}

export interface IMeta {
  total: number;
  per_page:number
  current_page: number;
  total_pages: number;
}


const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

export default api;

export const initMeta = {
  total: 1,
  per_page: 1,
  current_page: 1,
  total_pages: 1,
};
