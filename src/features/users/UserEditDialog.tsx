import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, Stack, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FormSelectField } from "../../components/forms/FormSelectField";
import { FormTextField } from "../../components/forms/FormTextField";
import { FormSubmitButton } from "../../components/forms/FormSubmitButton";
import { getApiErrorMessage } from "../../services/api/api-error";
import { updateUserSchema, type UpdateUserFormValues } from "../../services/users/users.schemas";
import type { UpdateUserInput, User } from "../../types/api";

interface Props { user: User | null; onClose(): void; onSave(id: string, values: UpdateUserInput): Promise<User> }

export function UserEditDialog({ user, onClose, onSave }: Props) {
  const [serverError, setServerError] = useState<string | null>(null);
  const { control, handleSubmit, reset, formState: { isSubmitting } } = useForm<UpdateUserFormValues>({
    resolver: zodResolver(updateUserSchema),
    defaultValues: { name: "", role: "OPERATOR", active: true },
  });
  useEffect(() => {
    if (user) { reset({ name: user.name, role: user.role === "CUSTOMER" ? "OPERATOR" : user.role, active: user.active }); setServerError(null); }
  }, [user, reset]);

  const submit = async (values: UpdateUserFormValues) => {
    if (!user) return;
    setServerError(null);
    const patch: UpdateUserInput = {};
    if (values.name !== user.name) patch.name = values.name;
    if (values.role !== user.role) patch.role = values.role;
    if (values.active !== user.active) patch.active = values.active;
    if (Object.keys(patch).length === 0) { onClose(); return; }
    try { await onSave(user.id, patch); onClose(); }
    catch (error) { setServerError(getApiErrorMessage(error)); }
  };

  return (
    <Dialog open={user !== null} onClose={isSubmitting ? undefined : onClose} fullWidth maxWidth="sm" aria-labelledby="edit-user-title">
      <DialogTitle id="edit-user-title">Edit staff user</DialogTitle>
      <form onSubmit={handleSubmit(submit)} noValidate>
        <DialogContent><Stack spacing={2} sx={{ pt: 1 }}>
          {serverError && <Alert severity="error" role="alert">{serverError}</Alert>}
          <FormTextField control={control} name="name" label="Full name" autoComplete="name" />
          <FormSelectField control={control} name="role" label="Role" options={[{ value: "ADMIN", label: "Administrator" }, { value: "OPERATOR", label: "Operator" }]} />
          <Controller control={control} name="active" render={({ field }) => <FormControlLabel control={<Checkbox checked={field.value} onChange={(_, checked) => field.onChange(checked)} />} label="Active account" />} />
        </Stack></DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={isSubmitting}>Cancel</Button>
          <FormSubmitButton isSubmitting={isSubmitting} variant="contained">Save changes</FormSubmitButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
