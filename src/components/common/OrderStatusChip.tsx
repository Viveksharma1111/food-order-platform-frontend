import { Chip } from "@mui/material";
import type { OrderStatus } from "../../types/api";
import { formatOrderStatus } from "../../features/orders/order-status";

const statusColor = {
  PLACED: "info",
  PREPARING: "warning",
  COMPLETED: "success",
  CANCELLED: "error",
} as const;

export function OrderStatusChip({ status }: { status: OrderStatus }) {
  return <Chip size="small" variant="outlined" color={statusColor[status]} label={formatOrderStatus(status)} />;
}
