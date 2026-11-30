import styled from "styled-components";

export const CancelOrderContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 12px 8px;
  text-align: center;
`;

export const CancelOrderIcon = styled.div`
  display: grid;
  width: 58px;
  height: 58px;
  place-items: center;
  border-radius: 50%;
  background: var(--color-danger-soft);
  color: var(--color-danger);
  svg { width: 30px; height: 30px; }
`;

export const CancelOrderTitle = styled.h3`
  margin: 0;
  color: var(--color-text);
  font-size: 1.1rem;
  font-weight: 800;
`;

export const CancelOrderDescription = styled.p`
  max-width: 440px;
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 0.9rem;
  line-height: 1.55;
`;

export const CancelOrderName = styled.strong`
  padding: 9px 14px;
  border-radius: 9px;
  background: var(--color-surface-muted);
  color: var(--color-text);
`;

export const CancelOrderNotice = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 9px;
  background: var(--color-warning-soft, var(--color-surface-muted));
  color: var(--color-warning, var(--color-danger));
  font-size: 0.85rem;
  font-weight: 700;
  svg { flex: 0 0 auto; }
`;
