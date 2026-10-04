import { Chip, Dialog, DialogContent, DialogTitle, Divider, Skeleton, Stack, Typography } from "@mui/material";
import type { Food } from "../../types/api";

interface Props { food: Food | null; loading: boolean; onClose(): void }

export function FoodDetailDialog({ food, loading, onClose }: Props) {
  return (
    <Dialog open={loading || food !== null} onClose={onClose} fullWidth maxWidth="sm" aria-labelledby="food-detail-title">
      <DialogTitle id="food-detail-title">Food details</DialogTitle>
      <DialogContent>
        {loading ? <Stack spacing={1.5} sx={{ py: 1 }}><Skeleton /><Skeleton /><Skeleton /></Stack> : food && <Stack spacing={2} sx={{ py: 1 }}>
          <Typography variant="h3">{food.name}</Typography>
          <Typography color="text.secondary">{food.description}</Typography>
          <Divider />
          <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
            <Chip size="small" label={food.category} />
            <Chip size="small" color="primary" label={`₹${food.price}`} />
            <Chip size="small" color={food.availability && !food.archived ? "success" : "default"} label={food.availability && !food.archived ? "Available" : "Unavailable"} />
            {food.archived && <Chip size="small" color="warning" label="Archived" />}
          </Stack>
          {food.archived && <Typography variant="body2" color="warning.dark">Archived foods cannot be ordered, even if their availability flag is on.</Typography>}
          <Typography variant="body2" color="text.secondary">Created {new Date(food.createdAt).toLocaleString()}</Typography>
          <Typography variant="body2" color="text.secondary">Last updated {new Date(food.updatedAt).toLocaleString()}</Typography>
        </Stack>}
      </DialogContent>
    </Dialog>
  );
}
