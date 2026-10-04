import FastfoodOutlinedIcon from "@mui/icons-material/FastfoodOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import { Box, Card, CardActionArea, CardContent, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { PageHeader } from "../../components/common/PageHeader";
import { useAuth } from "../../hooks/useAuth";

export function DashboardPage() {
  const { user } = useAuth();
  const shortcuts = [
    { title: "Food menu", description: "Maintain menu details and availability.", to: "/foods", icon: <FastfoodOutlinedIcon color="primary" fontSize="large" /> },
    { title: "Orders", description: "Order management will be available in a later phase.", to: "/orders", icon: <ReceiptLongOutlinedIcon color="primary" fontSize="large" /> },
    ...(user?.role === "ADMIN" ? [{ title: "Staff users", description: "Manage administrator and operator accounts.", to: "/users", icon: <PeopleAltOutlinedIcon color="primary" fontSize="large" /> }] : []),
  ];

  return (
    <>
      <PageHeader title={`Good to see you, ${user?.name ?? "there"}`} description={`Your ${user?.role === "ADMIN" ? "administrator" : "operator"} workspace for restaurant operations.`} />
      <Card sx={{ mb: 3, bgcolor: "primary.light", backgroundImage: "none" }}>
        <CardContent sx={{ p: { xs: 2.5, sm: 3.5 } }}>
          <Stack spacing={1}>
            <Typography variant="h2" component="h2">A clear view of your workspace</Typography>
            <Typography color="text.secondary" sx={{ maxWidth: 700 }}>Use these shortcuts to manage the menu and staff. Live operational metrics are not exposed by the current backend API, so no order counts or revenue figures are shown.</Typography>
          </Stack>
        </CardContent>
      </Card>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))" }, gap: 2 }}>
        {shortcuts.map((item) => <Card key={item.to}>
          <CardActionArea component={Link} to={item.to} sx={{ height: "100%" }}>
            <CardContent sx={{ p: 2.5 }}>
              <Stack spacing={2}>
                <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}><Typography variant="h3" component="h2">{item.title}</Typography>{item.icon}</Stack>
                <Typography variant="body2" color="text.secondary">{item.description}</Typography>
              </Stack>
            </CardContent>
          </CardActionArea>
        </Card>)}
      </Box>
    </>
  );
}
