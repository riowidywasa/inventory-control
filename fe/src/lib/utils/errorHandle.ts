import axios from "axios";

interface ApiErrorResponse {
  message: string;
}

export const getErrorMessage = (err: unknown): string => {
  if (axios.isAxiosError<ApiErrorResponse>(err)) {
    return err.response?.data?.message || "Terjadi kesalahan pada server";
  }

  if (err instanceof Error) {
    return err.message;
  }

  return "Terjadi kesalahan yang tidak terduga";
};
