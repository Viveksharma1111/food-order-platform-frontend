import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import { PlaceholderPage } from "../../components/layout/PlaceholderPage";

export function OrdersPage() {
  return <PlaceholderPage title="Orders · Coming soon" description="Order management is planned for a later phase. This route is a placeholder and does not yet display or process orders." icon={<ReceiptLongOutlinedIcon color="primary" sx={{ fontSize: 36 }} aria-hidden="true" />} />;
}
