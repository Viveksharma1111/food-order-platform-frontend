import type { AxiosResponse } from "axios";
import { apiClient } from "../api/client";
import type { ApiSuccess, LoginCredentials, LoginData, User } from "../../types/api";

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginData> {
    const response: AxiosResponse<ApiSuccess<LoginData>> = await apiClient.post("/auth/login", credentials);
    return response.data.data;
  },

  async currentUser(): Promise<User> {
    const response: AxiosResponse<ApiSuccess<User>> = await apiClient.get("/auth/me");
    return response.data.data;
  },
};
