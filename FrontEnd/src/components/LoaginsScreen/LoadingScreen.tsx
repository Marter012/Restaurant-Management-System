import ProcessingOverlay from "../ProcessingOverlay/ProcessingOverlay.tsx";
import { RetryButton } from "./LoadingScreenStyles.ts";

interface LoadingItem {
  label: string;
  completed: boolean;
}

interface LoadingScreenProps {
  items: LoadingItem[];
  error?: boolean;
  onRetry?: () => void;
}

const LoadingScreen = ({ items, error = false, onRetry }: LoadingScreenProps) => {
  const currentItem = items.find((item) => !item.completed);

  return (
    <ProcessingOverlay
      title={error ? "No se pudo iniciar el sistema" : "Preparando sistema"}
      message={error ? "Revisá la conexión e intentá nuevamente." : currentItem?.label ?? "El sistema está listo."}
      action={error && onRetry ? <RetryButton onClick={onRetry}>Reintentar</RetryButton> : undefined}
    />
  );
};

export default LoadingScreen;
