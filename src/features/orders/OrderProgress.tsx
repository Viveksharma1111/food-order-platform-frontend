import { Alert, Step, StepLabel, Stepper } from "@mui/material";
import type { OrderStatus } from "../../types/api";
import { getOrderProgressIndex } from "./order-status";

const steps = ["Placed", "Preparing", "Completed"] as const;

export function OrderProgress({ status }: { status: OrderStatus }) {
  if (status === "CANCELLED") {
    return <Alert severity="error">This order was cancelled.</Alert>;
  }

  const activeStep = getOrderProgressIndex(status);
  return (
    <Stepper activeStep={activeStep} alternativeLabel aria-label={`Order progress: ${status.toLowerCase()}`}>
      {steps.map((label, index) => (
        <Step key={label} completed={index < activeStep}>
          <StepLabel>{label}</StepLabel>
        </Step>
      ))}
    </Stepper>
  );
}
