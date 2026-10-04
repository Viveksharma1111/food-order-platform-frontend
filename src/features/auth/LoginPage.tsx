import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { Alert, Box, Card, CardContent, Stack, Typography } from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import { FormTextField } from "../../components/forms/FormTextField";
import { FormSubmitButton } from "../../components/forms/FormSubmitButton";
import { useAuth } from "../../hooks/useAuth";
import { getApiErrorMessage } from "../../services/api/api-error";
import { loginSchema } from "../../services/auth/auth.schemas";
import type { z } from "zod";

type LoginValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { control, handleSubmit, formState: { isSubmitting } } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (credentials: LoginValues) => {
    setSubmitError(null);
    try {
      await login(credentials);
      const state = location.state;
      const from = typeof state === "object" && state !== null && "from" in state && typeof state.from === "string" ? state.from : undefined;
      navigate(from?.startsWith("/") ? from : "/dashboard", { replace: true });
    } catch (error) {
      setSubmitError(getApiErrorMessage(error));
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center", p: 2 }}>
      <Card sx={{ width: "min(100%, 460px)" }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack component="form" onSubmit={handleSubmit(onSubmit)} spacing={2.5} sx={{ alignItems: "stretch" }} noValidate>
            <Box sx={{ width: 48, height: 48, borderRadius: 3, bgcolor: "primary.light", color: "primary.dark", display: "grid", placeItems: "center" }}>
              <LockOutlinedIcon aria-hidden="true" />
            </Box>
            <Stack spacing={0.5}>
              <Typography variant="h2" component="h1">Welcome back</Typography>
              <Typography color="text.secondary">Sign in to your Food Order Platform operations workspace.</Typography>
            </Stack>
            {submitError && <Alert severity="error" role="alert">{submitError}</Alert>}
            <FormTextField control={control} name="email" label="Email address" type="email" autoComplete="username" autoFocus />
            <FormTextField control={control} name="password" label="Password" type="password" autoComplete="current-password" />
            <FormSubmitButton isSubmitting={isSubmitting} variant="contained" size="large">Sign in</FormSubmitButton>
            <Typography variant="caption" color="text.secondary" sx={{ textAlign: "center" }}>Use your staff account to continue.</Typography>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
