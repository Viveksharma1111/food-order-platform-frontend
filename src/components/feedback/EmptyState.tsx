import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";
import { Button, Paper, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: ReactNode;
}

export function EmptyState({ title, description, actionLabel, onAction, icon }: EmptyStateProps) {
  return (
    <Paper variant="outlined" sx={{ p: { xs: 3, sm: 5 }, textAlign: "center", bgcolor: "background.paper" }}>
      <Stack spacing={1.5} sx={{ alignItems: "center", maxWidth: 460, mx: "auto" }}>
        {icon ?? <InboxOutlinedIcon color="primary" sx={{ fontSize: 36 }} aria-hidden="true" />}
        <Typography variant="h3" component="h2">{title}</Typography>
        <Typography color="text.secondary">{description}</Typography>
        {actionLabel && onAction && <Button onClick={onAction}>{actionLabel}</Button>}
      </Stack>
    </Paper>
  );
}
