import styled from "styled-components";
export const OrderCreateModal = styled.section`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;
  overflow: visible;
  background: transparent;
`;

export const CreateOrderButton = styled.button`
  width: calc(100% - 24px) !important;
  min-height: 52px;
  height: auto;
  border: none;
  border-radius: 13px;
  background: var(--color-accent);
  color: var(--color-white) !important;
  font-size: 0.9rem;
  margin: 10px 12px 12px !important;
  font-weight: 850;
  cursor: pointer;
  transition:
    background-color 0.35s ease,
    color 0.35s ease,
    opacity 0.35s ease,
    transform 0.2s ease,
    filter 0.2s ease;

  &.disabled {
    background-color: var(--color-danger);
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    filter: brightness(1.1);
  }
`;

export const MainOrder = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(318px, 360px);
  align-items: stretch;
  gap: clamp(14px, 1.35vw, 22px);
  width: 100%;
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;
  overflow: visible;

  @media (min-width: 1500px) {
    grid-template-columns: minmax(0, 1fr) minmax(340px, 380px);
  }

  @media (max-width: 1100px) {
    grid-template-columns: minmax(0, 1fr) minmax(300px, 330px);
    gap: 12px;
  }

  @media (max-width: 1023px) {
    display: block;
    min-height: 0;
    overflow: visible;
    > .mobile-hidden { display: none; }
    > .mobile-active { display: block; width: 100%; min-width: 0; }
  }
`;

export const StockWarningContent = styled.div`
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  align-items: start;
  gap: 14px;
  width: 100%;
  max-width: 620px;
  margin: 0 auto;
  padding: 8px 4px 2px;
  box-sizing: border-box;

  @media (max-width: 520px) {
    grid-template-columns: 40px minmax(0, 1fr);
    gap: 12px;
    padding: 4px 0 0;
  }
`;

export const StockWarningIcon = styled.span`
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border: 1px solid var(--color-warning);
  border-radius: 14px;
  background: var(--color-warning-soft);
  color: var(--color-warning);
  font-size: 1.5rem;
  font-weight: 900;

  @media (max-width: 520px) {
    width: 40px;
    height: 40px;
  }
`;

export const StockWarningMessage = styled.div`
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-width: 0;
  padding-top: 2px;

  strong {
    color: var(--color-primary);
    font-size: 1rem;
    font-weight: 850;
    line-height: 1.45;
  }

  span {
    color: var(--color-text-secondary);
    font-size: 0.9rem;
    line-height: 1.6;
  }

  @media (max-width: 520px) {
    strong {
      font-size: 0.94rem;
    }

    span {
      font-size: 0.85rem;
    }
  }
`;

export const StockWarningButton = styled.button<{
  $variant: "primary" | "secondary";
}>`
  min-height: 44px;
  padding: 0 19px;
  border: 1px solid
    ${({ $variant }) =>
      $variant === "primary" ? "var(--color-primary)" : "var(--color-border)"};
  border-radius: 11px;
  background: ${({ $variant }) =>
    $variant === "primary" ? "var(--color-primary)" : "var(--color-surface)"};
  color: ${({ $variant }) =>
    $variant === "primary" ? "var(--color-white)" : "var(--color-primary)"};
  font: inherit;
  font-size: 0.9rem;
  font-weight: 800;
  cursor: pointer;
  transition:
    background 160ms ease,
    transform 160ms ease;

  &:hover {
    background: ${({ $variant }) =>
      $variant === "primary"
        ? "var(--color-primary-hover)"
        : "var(--color-surface-hover)"};
  }

  &:active {
    transform: translateY(1px);
  }

  &:focus-visible {
    outline: 3px solid var(--color-accent);
    outline-offset: 3px;
  }

  @media (max-width: 520px) {
    width: 100%;
    min-height: 46px;
  }
`;

export const PromotionChoiceContent = styled.div`
  display: grid;
  gap: 12px;
  color: var(--color-text);

  > p {
    margin: 0;
    color: var(--color-text-secondary);
    line-height: 1.55;
  }
`;

export const PromotionChoiceCard = styled.article`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 15px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface-hover);

  > div {
    display: grid;
    gap: 4px;
    min-width: 0;
  }

  strong {
    color: var(--color-primary);
    overflow-wrap: anywhere;
  }

  span {
    color: var(--color-success);
    font-weight: 850;
  }

  @media (max-width: 480px) {
    align-items: stretch;
    flex-direction: column;
  }
`;

export const PromotionChoiceActions = styled.div`
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 5px;
`;

export const PromotionChoiceButton = styled.button<{ $secondary?: boolean }>`
  min-height: 40px;
  padding: 9px 14px;
  border: 1px solid
    ${({ $secondary }) =>
      $secondary ? "var(--color-border)" : "var(--color-primary)"};
  border-radius: var(--radius-sm);
  background: ${({ $secondary }) =>
    $secondary ? "var(--color-surface)" : "var(--color-primary)"};
  color: ${({ $secondary }) =>
    $secondary ? "var(--color-text-secondary)" : "var(--color-white)"};
  font-size: 0.83rem;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: ${({ $secondary }) =>
      $secondary ? "var(--color-surface-hover)" : "var(--color-primary-hover)"};
  }
`;

export const OrderCreatePanel = styled.section`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;

  &.order-products-panel {
    align-self: start;
    overflow: visible;
  }

  &.order-products-panel > :first-child {
    width: 100%;
    min-width: 0;
  }

  &.order-summary-panel {
    position: relative;
    width: 100%;
    height: 100%;
    max-height: 100%;
    min-height: 0;
    padding: 8px;
    box-sizing: border-box;
    overflow: hidden;
    z-index: 1;
    border: 1px solid color-mix(in srgb, var(--color-primary) 22%, var(--color-border));
    border-radius: 20px;
    background: var(--color-primary);
    box-shadow: 0 14px 36px color-mix(in srgb, var(--color-primary) 16%, transparent);
  }

  &.order-summary-panel > .order-summary-scroll {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    width: 100%;
    min-width: 0;
    min-height: 0;
    box-sizing: border-box;
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--color-accent) transparent;
  }

  &.order-summary-panel > .order-summary-scroll::-webkit-scrollbar { width: 5px; }
  &.order-summary-panel > .order-summary-scroll::-webkit-scrollbar-thumb {
    border-radius: 8px;
    background: var(--color-accent);
  }

  &.order-summary-panel > button {
    flex: 0 0 auto;
    width: 100%;
    min-height: 52px;
    margin: 8px 0 0;
    border-radius: 13px;
    background: var(--color-accent);
    box-shadow: 0 5px 14px color-mix(in srgb, var(--color-primary) 22%, transparent);
  }

  @media (max-width: 1023px) {
    &.order-summary-panel {
      height: auto;
      max-height: none;
      min-height: 0;
      padding: 8px;
      border-radius: 16px;
      overflow: visible;
    }

    &.order-summary-panel > .order-summary-scroll {
      flex: 0 1 auto;
      overflow: visible;
    }

    &.order-summary-panel > button {
      width: 100%;
      margin: 8px 0 0;
    }
  }
`;

export const OrderSummaryAnchor = styled.div`
  position: fixed;
  top: var(--order-summary-top, 160px);
  right: clamp(14px, 1.8vw, 26px);
  display: flex;
  align-self: stretch;
  width: 360px;
  height: auto;
  min-width: 0;
  min-height: 0;
  bottom: 14px;
  box-sizing: border-box;
  overflow: visible;
  z-index: 40;

  @media (min-width: 1500px) {
    width: 380px;
  }

  @media (min-width: 1024px) and (max-width: 1100px) {
    width: 330px;
  }

  @media (max-width: 1023px) {
    position: relative;
    inset: auto;
    display: block;
    width: 100%;
    height: auto;
    min-height: 0;
    z-index: auto;

    &.mobile-hidden { display: none; }
    &.mobile-active { display: block; }
  }
`;

export const MobileOrderSelector = styled.nav`
  display: none;

  @media (max-width: 1023px) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 5px;
    width: 100%;
    margin-bottom: 12px;
    padding: 5px;
    box-sizing: border-box;
    border: 1px solid var(--color-border);
    border-radius: 10px;
    background: var(--color-surface-hover);
  }

  @media (max-width: 500px) {
    gap: 4px;
    margin-bottom: 10px;
    padding: 4px;
  }
`;

export const MobileOrderButton = styled.button<{ $active: boolean }>`
  width: 100%;
  min-width: 0;
  min-height: 42px;
  padding: 8px 10px;
  border: 1px solid
    ${({ $active }) => ($active ? "var(--color-primary)" : "rgb(from var(--color-surface) r g b / 0)")};
  border-radius: 7px;
  background: ${({ $active }) =>
    $active ? "var(--color-primary)" : "rgb(from var(--color-surface) r g b / 0)"};
  color: ${({ $active }) =>
    $active ? "var(--color-white)" : "var(--color-text-secondary)"};
  font-size: 0.9rem;
  font-weight: ${({ $active }) => ($active ? 800 : 600)};
  cursor: pointer;
  transition:
    background 0.2s ease,
    transform 0.2s ease;

  &:hover {
    background: ${({ $active }) =>
      $active ? "var(--color-primary-hover)" : "var(--color-primary-soft)"};
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: 500px) {
    min-height: 38px;
    font-size: 0.82rem;
  }
`;

