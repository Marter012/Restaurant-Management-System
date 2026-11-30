import styled, { keyframes } from "styled-components";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export const ProcessingBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100000;
  display: grid;
  place-items: center;
  padding: 24px;
  background: color-mix(in srgb, var(--color-text) 62%, transparent);
  backdrop-filter: blur(4px);
  cursor: progress;
`;

export const ProcessingCard = styled.div`
  display: grid;
  justify-items: center;
  gap: 12px;
  width: min(360px, 100%);
  padding: 30px 24px;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  background: var(--color-surface, var(--color-white));
  color: var(--color-text);
  box-shadow: 0 20px 70px color-mix(in srgb, var(--color-text) 25%, transparent);
  text-align: center;

  strong { font-size: 1.08rem; }
  span { color: var(--color-text-secondary); font-size: 0.9rem; line-height: 1.5; }
`;

export const ProcessingSpinner = styled.div`
  width: 40px;
  height: 40px;
  border: 4px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;
