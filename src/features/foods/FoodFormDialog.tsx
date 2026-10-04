import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, Stack, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FormTextField } from "../../components/forms/FormTextField";
import { FormSubmitButton } from "../../components/forms/FormSubmitButton";
import { getApiErrorMessage } from "../../services/api/api-error";
import { foodSchema, type FoodFormValues } from "../../services/foods/foods.schemas";
import type { CreateFoodInput, Food, UpdateFoodInput } from "../../types/api";

interface Props {
  open: boolean;
  food: Food | null;
  onClose(): void;
  onCreate(input: CreateFoodInput): Promise<Food>;
  onUpdate(id: string, input: UpdateFoodInput): Promise<Food>;
}

export function FoodFormDialog({ open, food, onClose, onCreate, onUpdate }: Props) {
  const [serverError, setServerError] = useState<string | null>(null);
  const { control, handleSubmit, reset, formState: { isSubmitting } } = useForm<FoodFormValues>({
    resolver: zodResolver(foodSchema),
    defaultValues: { name: "", description: "", category: "", price: "", availability: true },
  });
  useEffect(() => {
    if (open) {
      reset(food ? { name: food.name, description: food.description, category: food.category, price: food.price, availability: food.availability } : { name: "", description: "", category: "", price: "", availability: true });
      setServerError(null);
    }
  }, [food, open, reset]);

  const submit = async (values: FoodFormValues) => {
    setServerError(null);
    try {
      if (!food) await onCreate({ ...values });
      else {
        const patch: UpdateFoodInput = {};
        if (values.name !== food.name) patch.name = values.name;
        if (values.description !== food.description) patch.description = values.description;
        if (values.category !== food.category) patch.category = values.category;
        if (values.price !== food.price) patch.price = values.price;
        if (values.availability !== food.availability) patch.availability = values.availability;
        if (Object.keys(patch).length > 0) await onUpdate(food.id, patch);
      }
      onClose();
    } catch (error) { setServerError(getApiErrorMessage(error)); }
  };

  return (
    <Dialog open={open} onClose={isSubmitting ? undefined : onClose} fullWidth maxWidth="sm" aria-labelledby="food-form-title">
      <DialogTitle id="food-form-title">{food ? "Edit food" : "Create food"}</DialogTitle>
      <form onSubmit={handleSubmit(submit)} noValidate>
        <DialogContent><Stack spacing={2} sx={{ pt: 1 }}>
          {serverError && <Alert severity="error" role="alert">{serverError}</Alert>}
          <FormTextField control={control} name="name" label="Food name" />
          <FormTextField control={control} name="description" label="Description" multiline minRows={3} />
          <FormTextField control={control} name="category" label="Category" />
          <FormTextField control={control} name="price" label="Price" inputMode="decimal" helperText="Enter a positive amount with up to two decimal places. The value is sent as an exact decimal string." />
          <Controller control={control} name="availability" render={({ field }) => <FormControlLabel control={<Checkbox checked={field.value} onChange={(_, checked) => field.onChange(checked)} />} label="Available to order" />} />
        </Stack></DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={isSubmitting}>Cancel</Button>
          <FormSubmitButton isSubmitting={isSubmitting} variant="contained">{food ? "Save changes" : "Create food"}</FormSubmitButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
