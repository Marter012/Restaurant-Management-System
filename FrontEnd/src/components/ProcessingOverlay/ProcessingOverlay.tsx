import type { ReactNode } from "react";
import { ProcessingBackdrop, ProcessingCard, ProcessingSpinner } from "./ProcessingOverlayStyles.ts";

interface ProcessingOverlayProps {
  title: string;
  message: string;
  action?: ReactNode;
}

const ProcessingOverlay = ({ title, message, action }: ProcessingOverlayProps) => (
  <ProcessingBackdrop role="status" aria-live="assertive" aria-label={title}>
    <ProcessingCard>
      <ProcessingSpinner aria-hidden="true" />
      <strong>{title}</strong>
      <span>{message}</span>
      {action}
    </ProcessingCard>
  </ProcessingBackdrop>
);

export default ProcessingOverlay;
