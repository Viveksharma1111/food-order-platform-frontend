import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, Checkbox, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, Stack, Button } from "@mui/material";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { FormSelectField } from "../../components/forms/FormSelectField";
import { FormTextField } from "../../components/forms/FormTextField";
import { FormSubmitButton } from "../../components/forms/FormSubmitButton";
import { getApiErrorMessage } from "../../services/api/api-error";
import { createUserSchema, type CreateUserFormValues } from "../../services/users/users.schemas";
import type { User } from "../../types/api";

interface Props { open: boolean; onClose(): void; onCreate(values: CreateUserFormValues): Promise<User> }

export function UserCreateDialog({ open, onClose, onCreate }: Props) {
  const [serverError, setServerError] = useState<string | null>(null);
  const { control, handleSubmit, reset, formState: { isSubmitting } } = useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserSchema),
    defaultValues: { name: "", email: "", password: "", role: "OPERATOR", active: true },
  });
  useEffect(() => { if (open) { reset({ name: "", email: "", password: "", role: "OPERATOR", active: true }); setServerError(null); } }, [open, reset]);

  const submit = async (values: CreateUserFormValues) => {
    setServerError(null);
    try { await onCreate(values); onClose(); }
    catch (error) { setServerError(getApiErrorMessage(error)); }
  };

  return (
    <Dialog open={open} onClose={isSubmitting ? undefined : onClose} fullWidth maxWidth="sm" aria-labelledby="create-user-title">
      <DialogTitle id="create-user-title">Create staff user</DialogTitle>
      <form onSubmit={handleSubmit(submit)} noValidate>
        <DialogContent><Stack spacing={2} sx={{ pt: 1 }}>
          {serverError && <Alert severity="error" role="alert">{serverError}</Alert>}
          <FormTextField control={control} name="name" label="Full name" autoComplete="name" />
          <FormTextField control={control} name="email" label="Email address" type="email" autoComplete="email" />
          <FormTextField control={control} name="password" label="Temporary password" type="password" autoComplete="new-password" helperText="At least 12 characters; maximum 72 UTF-8 bytes." />
          <FormSelectField control={control} name="role" label="Role" options={[{ value: "ADMIN", label: "Administrator" }, { value: "OPERATOR", label: "Operator" }]} />
          <Controller control={control} name="active" render={({ field }) => <FormControlLabel control={<Checkbox checked={field.value} onChange={(_, checked) => field.onChange(checked)} />} label="Active account" />} />
        </Stack></DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={isSubmitting}>Cancel</Button>
          <FormSubmitButton isSubmitting={isSubmitting} variant="contained">Create user</FormSubmitButton>
        </DialogActions>
      </form>
    </Dialog>
  );
}
