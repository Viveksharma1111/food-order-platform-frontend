import axios from "axios";
import type { ApiErrorBody, ApiErrorPayload } from "../../types/api";

const STATUS_MESSAGES: Record<number, string> = {
  400: "Please review the information and try again.",
  401: "Your session has expired. Sign in again to continue.",
  403: "You do not have permission to do that.",
  404: "The requested item could not be found.",
  409: "This action conflicts with the current data state.",
  422: "Please correct the highlighted information and try again.",
  500: "The service had a problem. Please try again shortly.",
};

export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number | undefined,
    readonly code: string | undefined,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function extractApiError(data: unknown): ApiErrorPayload | undefined {
  if (typeof data !== "object" || data === null || !("error" in data)) return undefined;
  const body = data as ApiErrorBody;
  if (body.success !== false || typeof body.error !== "object" || body.error === null) return undefined;
  return body.error;
}

export function normalizeApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const payload = extractApiError(error.response?.data);
    const status = error.response?.status;
    const message = payload?.message
      ?? (status === undefined ? "Unable to reach the service. Check your connection and try again." : STATUS_MESSAGES[status] ?? "The request could not be completed.");
    return new ApiError(message, status, payload?.code);
  }

  if (error instanceof ApiError) return error;
  return new ApiError("Something went wrong. Please try again.", undefined, undefined);
}

export function getApiErrorMessage(error: unknown): string {
  return normalizeApiError(error).message;
}
