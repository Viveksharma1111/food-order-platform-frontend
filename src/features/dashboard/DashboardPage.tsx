import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import { PageHeader } from "../../components/common/PageHeader";
import { EmptyState } from "../../components/feedback/EmptyState";

export function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="A clear starting point for your restaurant operations." />
      <EmptyState
        title="Your workspace is ready"
        description="Live operational metrics will appear here when supported data is available. No sample counts or revenue figures are shown."
        icon={<InsightsOutlinedIcon color="primary" sx={{ fontSize: 36 }} aria-hidden="true" />}
      />
    </>
  );
}
