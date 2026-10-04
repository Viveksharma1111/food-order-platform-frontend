import { Dialog, DialogContent, DialogTitle, Divider, Skeleton, Stack, Typography, Chip } from "@mui/material";
import type { User } from "../../types/api";

interface Props { user: User | null; loading: boolean; onClose(): void }

export function UserDetailDialog({ user, loading, onClose }: Props) {
  return (
    <Dialog open={loading || user !== null} onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="user-detail-title">
      <DialogTitle id="user-detail-title">Staff user details</DialogTitle>
      <DialogContent>
        {loading ? <Stack spacing={1.5} sx={{ py: 1 }}><Skeleton /><Skeleton /><Skeleton /></Stack> : user && <Stack spacing={2} sx={{ py: 1 }}>
          <Typography variant="h3">{user.name}</Typography>
          <Typography color="text.secondary">{user.email}</Typography>
          <Divider />
          <Stack direction="row" spacing={1}>
            <Chip size="small" color={user.role === "ADMIN" ? "primary" : "default"} label={user.role === "ADMIN" ? "Administrator" : user.role === "OPERATOR" ? "Operator" : "Customer"} />
            <Chip size="small" color={user.active ? "success" : "default"} label={user.active ? "Active" : "Inactive"} />
          </Stack>
          <Typography variant="body2" color="text.secondary">Created {new Date(user.createdAt).toLocaleString()}</Typography>
          <Typography variant="body2" color="text.secondary">Last updated {new Date(user.updatedAt).toLocaleString()}</Typography>
        </Stack>}
      </DialogContent>
    </Dialog>
  );
}
