import type { AxiosResponse } from "axios";
import { apiClient } from "../api/client";
import type { ApiSuccess, CreateUserInput, UpdateUserInput, User } from "../../types/api";

export const usersService = {
  async list(): Promise<User[]> {
    const response: AxiosResponse<ApiSuccess<User[]>> = await apiClient.get("/users");
    return response.data.data;
  },
  async create(input: CreateUserInput): Promise<User> {
    const response: AxiosResponse<ApiSuccess<User>> = await apiClient.post("/users", input);
    return response.data.data;
  },
  async get(id: string): Promise<User> {
    const response: AxiosResponse<ApiSuccess<User>> = await apiClient.get(`/users/${encodeURIComponent(id)}`);
    return response.data.data;
  },
  async update(id: string, input: UpdateUserInput): Promise<User> {
    const response: AxiosResponse<ApiSuccess<User>> = await apiClient.patch(`/users/${encodeURIComponent(id)}`, input);
    return response.data.data;
  },
};
