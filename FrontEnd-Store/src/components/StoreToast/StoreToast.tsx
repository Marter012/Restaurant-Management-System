import {
  CheckCircleIcon,
  WarningCircleIcon,
  XIcon
} from "../../utils/icons.ts";
import styled from "styled-components";
const Toast = styled.div<{ $kind: "success" | "error" }>`
  position: fixed;
  z-index: 120;
  left: 18px;
  bottom: 100px;
  width: min(360px, calc(100% - 36px));
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 14px 15px;
  border-radius: 14px;
  background: ${(p) => (p.$kind === "success" ? "var(--palette-e8f7ee)" : "var(--palette-fff0f0)")};
  border: 1px solid ${(p) => (p.$kind === "success" ? "var(--palette-a6dfba)" : "var(--palette-f0b5b5)")};
  color: ${(p) => (p.$kind === "success" ? "var(--palette-176b3a)" : "var(--palette-a52e35)")};
  box-shadow: 0 12px 35px var(--palette-00000022);
  animation: toast-in 0.22s ease-out;
  @keyframes toast-in {
    from {
      transform: translateX(-20px);
      opacity: 0;
    }
    to {
      transform: none;
      opacity: 1;
    }
  }
  svg {
    flex-shrink: 0;
  }
  span {
    font-size: 0.84rem;
    font-weight: 750;
    line-height: 1.4;
    flex: 1;
  }
  button {
    border: 0;
    background: var(--color-transparent);
    color: inherit;
  }
`;
export function StoreToast({
  message,
  kind,
  onClose,
}: {
  message: string;
  kind: "success" | "error";
  onClose: () => void;
}) {
  if (!message) return null;
  return (
    <Toast role="status" aria-live="polite" $kind={kind}>
      {kind === "success" ? <CheckCircleIcon /> : <WarningCircleIcon />}
      <span>{message}</span>
      <button onClick={onClose} aria-label="Cerrar aviso">
        <XIcon />
      </button>
    </Toast>
  );
}
