import type { AxiosResponse } from "axios";
import { apiClient } from "../api/client";
import type { ApiSuccess, CreateFoodInput, Food, UpdateFoodInput } from "../../types/api";

export const foodsService = {
  async list(): Promise<Food[]> {
    const response: AxiosResponse<ApiSuccess<Food[]>> = await apiClient.get("/foods");
    return response.data.data;
  },
  async create(input: CreateFoodInput): Promise<Food> {
    const response: AxiosResponse<ApiSuccess<Food>> = await apiClient.post("/foods", input);
    return response.data.data;
  },
  async get(id: string): Promise<Food> {
    const response: AxiosResponse<ApiSuccess<Food>> = await apiClient.get(`/foods/${encodeURIComponent(id)}`);
    return response.data.data;
  },
  async update(id: string, input: UpdateFoodInput): Promise<Food> {
    const response: AxiosResponse<ApiSuccess<Food>> = await apiClient.patch(`/foods/${encodeURIComponent(id)}`, input);
    return response.data.data;
  },
  async setAvailability(id: string, availability: boolean): Promise<Food> {
    const response: AxiosResponse<ApiSuccess<Food>> = await apiClient.patch(`/foods/${encodeURIComponent(id)}/availability`, { availability });
    return response.data.data;
  },
  async archive(id: string): Promise<Food> {
    const response: AxiosResponse<ApiSuccess<Food>> = await apiClient.patch(`/foods/${encodeURIComponent(id)}/archive`);
    return response.data.data;
  },
};
