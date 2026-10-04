import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import { Button, Card, CardActions, CardContent, Chip, Divider, IconButton, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tooltip, Typography } from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import { PageHeader } from "../../components/common/PageHeader";
import { ConfirmationDialog } from "../../components/feedback/ConfirmationDialog";
import { EmptyState } from "../../components/feedback/EmptyState";
import { ErrorState } from "../../components/feedback/ErrorState";
import { LoadingState } from "../../components/feedback/LoadingState";
import { useFeedback } from "../../hooks/useFeedback";
import { getApiErrorMessage } from "../../services/api/api-error";
import { foodsService } from "../../services/foods/foods.service";
import type { CreateFoodInput, Food, UpdateFoodInput } from "../../types/api";
import { FoodDetailDialog } from "./FoodDetailDialog";
import { FoodFormDialog } from "./FoodFormDialog";

export function FoodsPage() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingFood, setEditingFood] = useState<Food | null>(null);
  const [detailFood, setDetailFood] = useState<Food | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const detailRequest = useRef(0);
  const [archiveTarget, setArchiveTarget] = useState<Food | null>(null);
  const [archiveBusy, setArchiveBusy] = useState(false);
  const { notify } = useFeedback();

  const loadFoods = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try { setFoods(await foodsService.list()); }
    catch (cause) { setError(getApiErrorMessage(cause)); }
    finally { setIsLoading(false); }
  }, []);
  useEffect(() => { void loadFoods(); }, [loadFoods]);

  const createFood = async (input: CreateFoodInput) => {
    const created = await foodsService.create(input);
    setFoods((current) => [...current, created]);
    notify("Food created.");
    return created;
  };
  const updateFood = async (id: string, input: UpdateFoodInput) => {
    const updated = await foodsService.update(id, input);
    setFoods((current) => current.map((food) => food.id === updated.id ? updated : food));
    if (detailFood?.id === updated.id) setDetailFood(updated);
    notify("Food updated.");
    return updated;
  };
  const viewFood = async (id: string) => {
    const requestId = ++detailRequest.current;
    setDetailFood(null);
    setDetailLoading(true);
    try {
      const result = await foodsService.get(id);
      if (detailRequest.current === requestId) setDetailFood(result);
    } catch (cause) { if (detailRequest.current === requestId) notify(getApiErrorMessage(cause), "error"); }
    finally { if (detailRequest.current === requestId) setDetailLoading(false); }
  };
  const changeAvailability = async (food: Food) => {
    try {
      const updated = await foodsService.setAvailability(food.id, !food.availability);
      setFoods((current) => current.map((entry) => entry.id === updated.id ? updated : entry));
      notify(updated.availability ? "Food marked available." : "Food marked unavailable.");
    } catch (cause) { notify(getApiErrorMessage(cause), "error"); }
  };
  const archiveFood = async () => {
    if (!archiveTarget) return;
    setArchiveBusy(true);
    try {
      const archived = await foodsService.archive(archiveTarget.id);
      setFoods((current) => current.map((food) => food.id === archived.id ? archived : food));
      if (detailFood?.id === archived.id) setDetailFood(archived);
      notify("Food archived. It cannot be treated as available for orders.");
      setArchiveTarget(null);
    } catch (cause) { notify(getApiErrorMessage(cause), "error"); }
    finally { setArchiveBusy(false); }
  };
  const openCreate = () => { setEditingFood(null); setFormOpen(true); };
  const openEdit = (food: Food) => { setEditingFood(food); setFormOpen(true); };
  const foodActions = (food: Food) => <Stack direction="row" spacing={0.5} sx={{ justifyContent: "flex-end", flexWrap: "wrap" }}>
    <Button size="small" onClick={() => void viewFood(food.id)}>View</Button>
    <Button size="small" onClick={() => openEdit(food)}>Edit</Button>
    <Tooltip title={food.archived ? "Archived foods cannot be ordered" : food.availability ? "Mark unavailable" : "Mark available"}>
      <span><IconButton size="small" disabled={food.archived} aria-label={`${food.availability ? "Mark unavailable" : "Mark available"}: ${food.name}`} onClick={() => void changeAvailability(food)}>
        <Typography variant="caption" sx={{ px: 0.5 }}>{food.archived ? "Archived" : food.availability ? "Set off" : "Set on"}</Typography>
      </IconButton></span>
    </Tooltip>
    {!food.archived && <Button size="small" color="error" onClick={() => setArchiveTarget(food)}>Archive</Button>}
  </Stack>;
  const statusChips = (food: Food) => <Stack direction="row" spacing={0.75} sx={{ flexWrap: "wrap" }}>
    <Chip size="small" color={food.availability && !food.archived ? "success" : "default"} label={food.availability && !food.archived ? "Available" : "Unavailable"} />
    {food.archived && <Chip size="small" color="warning" label="Archived" />}
  </Stack>;

  return (
    <>
      <PageHeader title="Foods" description="Maintain the menu, availability, and archived items." action={<Button variant="contained" startIcon={<AddOutlinedIcon />} onClick={openCreate}>Add food</Button>} />
      {error ? <ErrorState message={error} onRetry={() => void loadFoods()} /> : isLoading ? <LoadingState label="Loading foods" /> : foods.length === 0 ?
        <EmptyState title="Your menu is empty" description="Add your first food item to start building the restaurant menu." actionLabel="Add food" onAction={openCreate} /> :
        <>
          <TableContainer sx={{ display: { xs: "none", md: "block" }, bgcolor: "background.paper", border: "1px solid", borderColor: "divider", borderRadius: 2 }}>
            <Table aria-label="Food menu management">
              <TableHead><TableRow><TableCell>Food</TableCell><TableCell>Category</TableCell><TableCell>Price</TableCell><TableCell>Status</TableCell><TableCell align="right">Actions</TableCell></TableRow></TableHead>
              <TableBody>{foods.map((food) => <TableRow key={food.id} hover>
                <TableCell><Stack spacing={0.25}><Typography sx={{ fontWeight: 600 }}>{food.name}</Typography><Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{food.description}</Typography></Stack></TableCell>
                <TableCell>{food.category}</TableCell><TableCell>₹{food.price}</TableCell><TableCell>{statusChips(food)}</TableCell><TableCell align="right">{foodActions(food)}</TableCell>
              </TableRow>)}</TableBody>
            </Table>
          </TableContainer>
          <Stack spacing={1.5} sx={{ display: { xs: "flex", md: "none" } }}>
            {foods.map((food) => <Card key={food.id} variant="outlined"><CardContent sx={{ pb: 1 }}>
              <Stack spacing={1}><Stack direction="row" spacing={1} sx={{ justifyContent: "space-between" }}><Typography variant="h3">{food.name}</Typography><Typography color="primary.dark" sx={{ whiteSpace: "nowrap", fontWeight: 700 }}>₹{food.price}</Typography></Stack><Typography color="text.secondary">{food.category}</Typography><Typography variant="body2">{food.description}</Typography>{statusChips(food)}</Stack>
            </CardContent><Divider /><CardActions sx={{ justifyContent: "flex-end", flexWrap: "wrap" }}>{foodActions(food)}</CardActions></Card>)}
          </Stack>
        </>
      }
      <FoodFormDialog open={formOpen} food={editingFood} onClose={() => setFormOpen(false)} onCreate={createFood} onUpdate={updateFood} />
      <FoodDetailDialog food={detailFood} loading={detailLoading} onClose={() => { detailRequest.current += 1; setDetailFood(null); setDetailLoading(false); }} />
      <ConfirmationDialog open={archiveTarget !== null} title="Archive this food?" description={`${archiveTarget?.name ?? "This food"} will be soft archived and cannot be treated as available for orders. This action can’t be undone from this screen.`} confirmLabel="Archive food" isBusy={archiveBusy} onCancel={() => setArchiveTarget(null)} onConfirm={() => void archiveFood()} />
    </>
  );
}
