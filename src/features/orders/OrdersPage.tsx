import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import { Button, Card, CardActions, CardContent, Chip, FormControl, InputLabel, MenuItem, Select, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import { PageHeader } from "../../components/common/PageHeader";
import { ConfirmationDialog } from "../../components/feedback/ConfirmationDialog";
import { EmptyState } from "../../components/feedback/EmptyState";
import { ErrorState } from "../../components/feedback/ErrorState";
import { LoadingState } from "../../components/feedback/LoadingState";
import { useFeedback } from "../../hooks/useFeedback";
import { getApiErrorMessage } from "../../services/api/api-error";
import { ordersService } from "../../services/orders/orders.service";
import type { OrderStatus, StaffOrder } from "../../types/api";
import { OrderDetailDialog } from "./OrderDetailDialog";
import { canTransitionOrder, formatOrderStatus, ORDER_STATUSES } from "./order-status";

type StatusFilter = "ALL" | OrderStatus;

function formatDate(value: string): string {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function statusColor(status: OrderStatus): "default" | "primary" | "success" | "error" {
  if (status === "COMPLETED") return "success";
  if (status === "CANCELLED") return "error";
  return status === "PREPARING" ? "primary" : "default";
}

export function OrdersPage() {
  const [orders, setOrders] = useState<StaffOrder[]>([]);
  const [filter, setFilter] = useState<StatusFilter>("ALL");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [detail, setDetail] = useState<StaffOrder | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [cancelTarget, setCancelTarget] = useState<StaffOrder | null>(null);
  const detailRequest = useRef(0);
  const { notify } = useFeedback();

  const loadOrders = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try { setOrders(await ordersService.list(filter === "ALL" ? undefined : filter)); }
    catch (cause) { setError(getApiErrorMessage(cause)); }
    finally { setIsLoading(false); }
  }, [filter]);
  useEffect(() => { void loadOrders(); }, [loadOrders]);

  const openOrder = async (id: string) => {
    const requestId = ++detailRequest.current;
    setDetail(null);
    setDetailError(null);
    setDetailLoading(true);
    setDetailOpen(true);
    try {
      const result = await ordersService.get(id);
      if (detailRequest.current === requestId) setDetail(result);
    } catch (cause) { if (detailRequest.current === requestId) setDetailError(getApiErrorMessage(cause)); }
    finally { if (detailRequest.current === requestId) setDetailLoading(false); }
  };

  const closeDetail = () => {
    detailRequest.current += 1;
    setDetailOpen(false);
    setDetail(null);
    setDetailError(null);
    setDetailLoading(false);
  };

  const replaceOrder = (updated: StaffOrder) => {
    setOrders((current) => current.flatMap((order) => {
      if (order.id !== updated.id) return [order];
      return filter === "ALL" || filter === updated.status ? [updated] : [];
    }));
    setDetail(updated);
  };

  const saveNotes = async (notes: string | null) => {
    if (!detail || busy || (notes !== null && notes.length > 1000)) return;
    setBusy(true);
    setDetailError(null);
    try {
      replaceOrder(await ordersService.updateNotes(detail.id, { notes }));
      notify("Order notes updated.");
    } catch (cause) {
      const message = getApiErrorMessage(cause);
      setDetailError(message);
      notify(message, "error");
    } finally { setBusy(false); }
  };

  const updateStatus = async (status: OrderStatus) => {
    if (!detail || busy || !canTransitionOrder(detail.status, status)) return;
    setBusy(true);
    setDetailError(null);
    try {
      replaceOrder(await ordersService.updateStatus(detail.id, status));
      notify(`Order marked ${formatOrderStatus(status).toLowerCase()}.`);
    } catch (cause) {
      const message = getApiErrorMessage(cause);
      setDetailError(message);
      notify(message, "error");
      if (["PLACED", "PREPARING", "COMPLETED", "CANCELLED"].includes(filter)) await loadOrders();
    } finally { setBusy(false); }
  };

  const handleStatusAction = (status: OrderStatus) => {
    if (!detail || !canTransitionOrder(detail.status, status)) return;
    if (status === "CANCELLED") setCancelTarget(detail);
    else void updateStatus(status);
  };

  const orderActions = (order: StaffOrder) => <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "flex-end", flexWrap: "wrap" }}>
    <Button size="small" onClick={() => void openOrder(order.id)}>View</Button>
  </Stack>;

  return (
    <>
      <PageHeader title="Orders" description="Review customer orders and move them through the kitchen workflow." action={<Button variant="outlined" startIcon={<RefreshOutlinedIcon />} onClick={() => void loadOrders()} disabled={isLoading}>Refresh</Button>} />
      <Stack direction={{ xs: "column", sm: "row" }} sx={{ mb: 2.5, justifyContent: "space-between", alignItems: { sm: "center" } }} spacing={1.5}>
        <Typography color="text.secondary">{isLoading ? "Loading orders…" : `${orders.length} ${orders.length === 1 ? "order" : "orders"}`}</Typography>
        <FormControl size="small" sx={{ width: { xs: "100%", sm: 220 } }}>
          <InputLabel id="order-status-filter-label">Status</InputLabel>
          <Select labelId="order-status-filter-label" label="Status" value={filter} onChange={(event) => setFilter(event.target.value as StatusFilter)}>
            <MenuItem value="ALL">All statuses</MenuItem>
            {ORDER_STATUSES.map((status) => <MenuItem key={status} value={status}>{formatOrderStatus(status)}</MenuItem>)}
          </Select>
        </FormControl>
      </Stack>
      {error ? <ErrorState message={error} onRetry={() => void loadOrders()} /> : isLoading ? <LoadingState label="Loading orders" /> : orders.length === 0 ?
        <EmptyState title="No orders found" description={filter === "ALL" ? "There are no orders to display yet." : `There are no ${formatOrderStatus(filter).toLowerCase()} orders.`} /> :
        <>
          <TableContainer sx={{ display: { xs: "none", md: "block" }, bgcolor: "background.paper", border: "1px solid", borderColor: "divider", borderRadius: 2 }}>
            <Table aria-label="Orders">
              <TableHead><TableRow><TableCell>Order</TableCell><TableCell>Customer</TableCell><TableCell>Status</TableCell><TableCell>Items</TableCell><TableCell>Total</TableCell><TableCell>Created</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
              <TableBody>{orders.map((order) => <TableRow key={order.id} hover>
                <TableCell><Typography sx={{ fontWeight: 650 }}>{order.reference}</Typography></TableCell>
                <TableCell><Stack spacing={0.25}><Typography>{order.customer.name}</Typography><Typography variant="body2" color="text.secondary">{order.customer.email}</Typography></Stack></TableCell>
                <TableCell><Chip size="small" color={statusColor(order.status)} label={formatOrderStatus(order.status)} /></TableCell>
                <TableCell>{order.items.reduce((count, item) => count + item.quantity, 0)} items</TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>₹{order.total}</TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>{formatDate(order.createdAt)}</TableCell>
                <TableCell align="right">{orderActions(order)}</TableCell>
              </TableRow>)}</TableBody>
            </Table>
          </TableContainer>
          <Stack spacing={1.5} sx={{ display: { xs: "flex", md: "none" } }}>
            {orders.map((order) => <Card key={order.id} variant="outlined"><CardContent>
              <Stack spacing={1.25}><Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}><Typography variant="h3" sx={{ overflowWrap: "anywhere" }}>{order.reference}</Typography><Chip size="small" color={statusColor(order.status)} label={formatOrderStatus(order.status)} /></Stack>
                <Typography sx={{ fontWeight: 600 }}>{order.customer.name}</Typography><Typography variant="body2" color="text.secondary">{order.customer.email}</Typography>
                <Stack direction="row" sx={{ justifyContent: "space-between" }}><Typography variant="body2" color="text.secondary">{order.items.reduce((count, item) => count + item.quantity, 0)} items · {formatDate(order.createdAt)}</Typography><Typography sx={{ fontWeight: 700 }}>₹{order.total}</Typography></Stack>
              </Stack>
            </CardContent><CardActions sx={{ justifyContent: "flex-end" }}>{orderActions(order)}</CardActions></Card>)}
          </Stack>
        </>
      }
      <OrderDetailDialog open={detailOpen} order={detail} loading={detailLoading} busy={busy} error={detailError} onClose={closeDetail} onSaveNotes={saveNotes} onChangeStatus={handleStatusAction} />
      <ConfirmationDialog open={cancelTarget !== null} title="Cancel this order?" description={`Order ${cancelTarget?.reference ?? ""} will be moved to the terminal cancelled state.`} confirmLabel="Cancel order" isBusy={busy} onCancel={() => setCancelTarget(null)} onConfirm={() => { setCancelTarget(null); void updateStatus("CANCELLED"); }} />
    </>
  );
}
