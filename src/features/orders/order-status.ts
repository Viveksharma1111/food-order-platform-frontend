import type { OrderStatus } from "../../types/api";

export const ORDER_STATUSES = ["PLACED", "PREPARING", "COMPLETED", "CANCELLED"] as const satisfies readonly OrderStatus[];

const allowedTransitions: Readonly<Record<OrderStatus, readonly OrderStatus[]>> = {
  PLACED: ["PREPARING", "CANCELLED"],
  PREPARING: ["COMPLETED"],
  COMPLETED: [],
  CANCELLED: [],
};

/** UI affordance only. The backend remains authoritative for transition validation. */
export function canTransitionOrder(current: OrderStatus, next: OrderStatus): boolean {
  return allowedTransitions[current].includes(next);
}

export function formatOrderStatus(status: OrderStatus): string {
  return status.charAt(0) + status.slice(1).toLowerCase();
}

export function getOrderProgressIndex(status: Exclude<OrderStatus, "CANCELLED">): number {
  return ["PLACED", "PREPARING", "COMPLETED"].indexOf(status);
}
