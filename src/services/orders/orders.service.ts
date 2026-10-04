import type { AxiosResponse } from "axios";
import { z } from "zod";
import { apiClient } from "../api/client";
import type { ApiSuccess, OrderStatus, StaffOrder } from "../../types/api";
import { staffOrderResponseSchema, staffOrdersSchema, type OrderNotesInput } from "./orders.schemas";

const staffOrdersResponseSchema = z.object({ success: z.literal(true), data: staffOrdersSchema }).strict();
const staffOrderEnvelopeSchema = z.object({ success: z.literal(true), data: staffOrderResponseSchema }).strict();

function parseOrderEnvelope(data: unknown): StaffOrder {
  return staffOrderEnvelopeSchema.parse(data).data;
}

export const ordersService = {
  async list(status?: OrderStatus): Promise<StaffOrder[]> {
    const response: AxiosResponse<ApiSuccess<unknown>> = await apiClient.get("/orders", { params: status ? { status } : undefined });
    return staffOrdersResponseSchema.parse(response.data).data;
  },
  async get(id: string): Promise<StaffOrder> {
    const response: AxiosResponse<unknown> = await apiClient.get(`/orders/${encodeURIComponent(id)}`);
    return parseOrderEnvelope(response.data);
  },
  async updateNotes(id: string, input: OrderNotesInput): Promise<StaffOrder> {
    const response: AxiosResponse<unknown> = await apiClient.patch(`/orders/${encodeURIComponent(id)}/notes`, input);
    return parseOrderEnvelope(response.data);
  },
  async updateStatus(id: string, status: OrderStatus): Promise<StaffOrder> {
    const response: AxiosResponse<unknown> = await apiClient.patch(`/orders/${encodeURIComponent(id)}/status`, { status });
    return parseOrderEnvelope(response.data);
  },
};
