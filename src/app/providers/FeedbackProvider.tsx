import { useCallback, useMemo, useState, type PropsWithChildren } from "react";
import { Alert, Snackbar } from "@mui/material";
import { FeedbackContext, type FeedbackSeverity } from "./feedback-context";

interface FeedbackMessage { message: string; severity: FeedbackSeverity; id: number }

export function FeedbackProvider({ children }: PropsWithChildren) {
  const [feedback, setFeedback] = useState<FeedbackMessage | null>(null);

  const notify = useCallback((message: string, severity: FeedbackSeverity = "success") => {
    setFeedback({ message, severity, id: Date.now() });
  }, []);

  const value = useMemo(() => ({ notify }), [notify]);

  return (
    <FeedbackContext.Provider value={value}>
      {children}
      <Snackbar
        key={feedback?.id}
        open={feedback !== null}
        autoHideDuration={4500}
        onClose={() => setFeedback(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert severity={feedback?.severity ?? "info"} variant="filled" onClose={() => setFeedback(null)}>
          {feedback?.message}
        </Alert>
      </Snackbar>
    </FeedbackContext.Provider>
  );
}
