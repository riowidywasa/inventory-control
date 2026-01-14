import api, { type IApiResponse } from ".";

export interface IUser {
  id: number;
  display: string; 
  email: string;
}

export const userApi = async (page: number, per_page: number): Promise<IApiResponse<IUser[]>> => {
  const res = await api.get(`/users?page=${page}&per_page=${per_page}`);
  return res.data;
};

export const userUpdateRoleApi = async (
  userId: number,
  roleId: number
): Promise<IApiResponse<IUser>> => {
  const res = await api.put(`/users/${userId}/change-role`, { role_id: roleId });
  return res.data;
};
