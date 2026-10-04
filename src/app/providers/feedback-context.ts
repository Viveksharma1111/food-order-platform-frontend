import { createContext } from "react";

export type FeedbackSeverity = "success" | "error" | "info" | "warning";
export interface FeedbackContextValue { notify(message: string, severity?: FeedbackSeverity): void }

export const FeedbackContext = createContext<FeedbackContextValue | null>(null);
