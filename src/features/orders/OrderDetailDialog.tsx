import { Alert, Button, Chip, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import type { OrderStatus, StaffOrder } from "../../types/api";
import { formatOrderStatus } from "./order-status";
import { OrderProgress } from "./OrderProgress";

interface OrderDetailDialogProps {
  open: boolean;
  order: StaffOrder | null;
  loading: boolean;
  busy: boolean;
  error: string | null;
  onClose(): void;
  onSaveNotes(notes: string | null): Promise<void>;
  onChangeStatus(status: OrderStatus): void;
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

export function OrderDetailDialog({ open, order, loading, busy, error, onClose, onSaveNotes, onChangeStatus }: OrderDetailDialogProps) {
  const [notes, setNotes] = useState("");
  useEffect(() => { setNotes(order?.notes ?? ""); }, [order?.id, order?.notes]);

  const canSaveNotes = order !== null && !busy && notes !== (order.notes ?? "");
  return (
    <Dialog open={open} onClose={busy ? undefined : onClose} fullWidth maxWidth="md" aria-labelledby="order-detail-title">
      <DialogTitle id="order-detail-title">{loading ? "Loading order" : `Order ${order?.reference ?? ""}`}</DialogTitle>
      <DialogContent dividers>
        {loading && <Typography role="status">Loading order details…</Typography>}
        {error && <Alert severity="error" role="alert" sx={{ mb: 2 }}>{error}</Alert>}
        {order && <Stack spacing={2.5}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "space-between" }}>
            <Stack spacing={0.5}><Typography variant="h3">{order.customer.name}</Typography><Typography color="text.secondary">{order.customer.email}</Typography></Stack>
            <Chip color={order.status === "COMPLETED" ? "success" : order.status === "CANCELLED" ? "error" : "primary"} label={formatOrderStatus(order.status)} />
          </Stack>
          <OrderProgress status={order.status} />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Typography variant="body2" color="text.secondary">Created {formatDate(order.createdAt)}</Typography>
            <Typography variant="body2" color="text.secondary">Updated {formatDate(order.updatedAt)}</Typography>
          </Stack>
          <Divider />
          <Stack spacing={1}><Typography variant="h3">Items</Typography>
            <Table size="small" aria-label="Order items">
              <TableHead><TableRow><TableCell>Food</TableCell><TableCell align="right">Unit price</TableCell><TableCell align="right">Qty</TableCell><TableCell align="right">Line total</TableCell></TableRow></TableHead>
              <TableBody>{order.items.map((item, index) => <TableRow key={`${item.foodId}-${index}`}><TableCell>{item.foodName}</TableCell><TableCell align="right">₹{item.unitPrice}</TableCell><TableCell align="right">{item.quantity}</TableCell><TableCell align="right">₹{item.lineTotal}</TableCell></TableRow>)}</TableBody>
              <TableHead><TableRow><TableCell colSpan={3} align="right" sx={{ fontWeight: 700 }}>Order total</TableCell><TableCell align="right" sx={{ fontWeight: 700 }}>₹{order.total}</TableCell></TableRow></TableHead>
            </Table>
          </Stack>
          <Divider />
          <Stack spacing={1}>
            <Typography variant="h3">Kitchen notes</Typography>
            <TextField label="Order notes" value={notes} onChange={(event) => setNotes(event.target.value)} multiline minRows={2} maxRows={5} slotProps={{ htmlInput: { maxLength: 1000 } }} helperText={`${notes.length}/1000 characters`} disabled={busy} />
            <Button variant="outlined" onClick={() => void onSaveNotes(notes.trim() || null)} disabled={!canSaveNotes} sx={{ alignSelf: "flex-start" }}>Save notes</Button>
          </Stack>
        </Stack>}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2, justifyContent: "space-between", flexWrap: "wrap", gap: 1 }}>
        <Button onClick={onClose} disabled={busy}>Close</Button>
        {order && <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap", justifyContent: "flex-end" }}>
          {order.status === "PLACED" && <><Button color="error" onClick={() => onChangeStatus("CANCELLED")} disabled={busy}>Cancel order</Button><Button variant="contained" onClick={() => onChangeStatus("PREPARING")} disabled={busy}>Start preparing</Button></>}
          {order.status === "PREPARING" && <Button variant="contained" onClick={() => onChangeStatus("COMPLETED")} disabled={busy}>Mark completed</Button>}
        </Stack>}
      </DialogActions>
    </Dialog>
  );
}
