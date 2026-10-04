import { Box, Skeleton, Stack } from "@mui/material";

export function LoadingState({ label = "Loading" }: { label?: string }) {
  return (
    <Box role="status" aria-label={label}>
      <Stack spacing={1.5}>
        <Skeleton variant="rounded" height={112} />
        <Skeleton variant="rounded" height={56} />
        <Skeleton variant="rounded" height={56} />
      </Stack>
    </Box>
  );
}
