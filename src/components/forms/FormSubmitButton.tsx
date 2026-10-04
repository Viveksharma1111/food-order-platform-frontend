import { Button, CircularProgress, type ButtonProps } from "@mui/material";

interface FormSubmitButtonProps extends Omit<ButtonProps, "type"> {
  isSubmitting: boolean;
}

export function FormSubmitButton({ isSubmitting, children, ...props }: FormSubmitButtonProps) {
  return (
    <Button {...props} type="submit" disabled={isSubmitting || props.disabled}>
      {isSubmitting && <CircularProgress size={16} color="inherit" sx={{ mr: 1 }} aria-label="Submitting" />}
      {children}
    </Button>
  );
}
