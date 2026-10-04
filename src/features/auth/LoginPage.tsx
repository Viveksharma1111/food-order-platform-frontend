import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { Box, Card, CardContent, Stack, Typography } from "@mui/material";

export function LoginPage() {
  return (
    <Box sx={{ minHeight: "100vh", display: "grid", placeItems: "center", p: 2 }}>
      <Card sx={{ width: "min(100%, 460px)" }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack spacing={2} sx={{ alignItems: "flex-start" }}>
            <Box sx={{ width: 48, height: 48, borderRadius: 3, bgcolor: "primary.light", color: "primary.dark", display: "grid", placeItems: "center" }}>
              <LockOutlinedIcon aria-hidden="true" />
            </Box>
            <Stack spacing={0.5}>
              <Typography variant="h2" component="h1">Operations workspace</Typography>
              <Typography color="text.secondary">Sign-in is connected to the backend API foundation. The login form is part of the next approved phase.</Typography>
            </Stack>
            <Typography variant="caption" color="text.secondary">Food Order Platform · Staff access</Typography>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
