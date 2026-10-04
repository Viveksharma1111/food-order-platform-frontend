import { Stack, Typography, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  sx?: SxProps<Theme>;
}

export function PageHeader({ title, description, action, sx }: PageHeaderProps) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3, alignItems: { sm: "center" }, justifyContent: "space-between", ...sx }}>
      <Stack spacing={0.5}>
        <Typography variant="h1" component="h1">{title}</Typography>
        {description && <Typography color="text.secondary">{description}</Typography>}
      </Stack>
      {action}
    </Stack>
  );
}
