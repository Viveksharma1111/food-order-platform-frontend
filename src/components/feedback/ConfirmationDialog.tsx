import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material";

interface ConfirmationDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onCancel(): void;
  onConfirm(): void;
  isBusy?: boolean;
}

export function ConfirmationDialog({ open, title, description, confirmLabel = "Confirm", onCancel, onConfirm, isBusy = false }: ConfirmationDialogProps) {
  return (
    <Dialog open={open} onClose={isBusy ? undefined : onCancel} aria-labelledby="confirmation-title" aria-describedby="confirmation-description">
      <DialogTitle id="confirmation-title">{title}</DialogTitle>
      <DialogContent><DialogContentText id="confirmation-description">{description}</DialogContentText></DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onCancel} disabled={isBusy}>Cancel</Button>
        <Button onClick={onConfirm} color="error" variant="contained" disabled={isBusy}>{confirmLabel}</Button>
      </DialogActions>
    </Dialog>
  );
}
