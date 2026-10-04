import { Paper, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";
import { PageHeader } from "../common/PageHeader";
import { EmptyState } from "../feedback/EmptyState";

interface PlaceholderPageProps {
  title: string;
  description: string;
  icon?: ReactNode;
}

export function PlaceholderPage({ title, description, icon }: PlaceholderPageProps) {
  return (
    <>
      <PageHeader title={title} description={description} />
      <EmptyState
        title="Workspace is ready for real data"
        description="This foundation phase does not use sample records or fabricated metrics. The feature view will be connected to the documented backend API in a later phase."
        icon={icon}
      />
      <Paper variant="outlined" sx={{ mt: 2.5, p: 2.5 }}>
        <Stack spacing={0.5}>
          <Typography variant="subtitle2">Backend-connected foundation</Typography>
          <Typography variant="body2" color="text.secondary">{description}</Typography>
        </Stack>
      </Paper>
    </>
  );
}
