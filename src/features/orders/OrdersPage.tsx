import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import { PlaceholderPage } from "../../components/layout/PlaceholderPage";

export function OrdersPage() {
  return <PlaceholderPage title="Orders" description="Review order activity, customer details, and processing status." icon={<ReceiptLongOutlinedIcon color="primary" sx={{ fontSize: 36 }} aria-hidden="true" />} />;
}
