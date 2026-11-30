import styled, { css, keyframes } from "styled-components";

const orderPanelEnterFixed = keyframes`
  from {
    opacity: 0.96;
    transform: translateY(8px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
`;
export const OrderCreateModal = styled.section`
  display: flex;
  flex-direction: column;

  width: 100%;
  height: auto;
  min-height: 100dvh;
  min-width: 0;

  box-sizing: border-box;
  overflow: visible;
  flex: 1 0 auto;

  border: 1px solid var(--color-border);
  border-radius: 18px;
  background: var(--color-background);
  box-shadow: 0 24px 80px var(--color-text);

  @media (max-width: 700px) {
    min-height: 96dvh;
    border-radius: 13px;
  }
`;

export const CreateOrderButton = styled.button`
  width: 100% !important;
  height: 50px;
  border: none;
  border-radius: 0px;
  background: var(--color-accent);
  color: var(--color-white) !important;
  font-size: 0.9rem;
  margin: 0 !important;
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
  grid-template-columns: minmax(0, 7fr) minmax(300px, 3fr);
                                                                
  align-items: stretch;
  align-content: stretch;
  gap: 16px;

  width: 100%;
  min-width: 0;
  height: auto;
  min-height: 100%;
  flex: 1 0 auto;

  overflow: visible;

  @media (max-width: 1023px) {
    display: block;
    height: auto;
    min-height: 0;
    flex: initial;
    overflow: visible;

    > .mobile-hidden {
      display: none;
    }

    > .mobile-active {
      display: block;
      width: 100%;
      min-width: 0;
      min-height: 0;
    }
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

export const OrderCreatePanel = styled.section<{
  $fixed?: boolean;
  $atBottom?: boolean;
  $fixedLeft?: number;
  $fixedWidth?: number;
}>`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  min-height: 0;
  height: auto;
  box-sizing: border-box;
  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-text) 4%, color-mix(in srgb, var(--color-surface) 0%, var(--color-surface) 0%));

  > :not(header) {
    min-width: 0;
  }

                                                                
  &.order-products-panel {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%;
    height: auto;
    min-height: 0;
    max-height: none;
    overflow: visible;
  }

  &.order-products-panel > :first-child {
    flex: 0 0 auto;
    width: 100%;
    height: auto;
    min-height: 0;
    max-height: none;
    overflow: visible;
  }

                                                                     
  &.order-summary-panel {
    position: relative;
    top: auto;
    right: auto;
    bottom: auto;
    left: auto;
    display: flex;
    flex-direction: column;
    width: 100%;
    min-width: 0;
    height: 100dvh;
    max-height: 100dvh;
    box-sizing: border-box;
    overflow: hidden;
    z-index: 20;
    transition: box-shadow 180ms ease;
  }

                                                             
  &.order-summary-panel {
    ${({ $fixed, $fixedLeft, $fixedWidth }) =>
      $fixed &&
      css`
        position: fixed;
        top: 0;
        left: ${$fixedLeft ?? 0}px;
        width: ${$fixedWidth ?? 0}px;
        height: 100dvh;
        max-height: 100dvh;
        z-index: 100;

        animation: ${orderPanelEnterFixed} 180ms cubic-bezier(0.22, 1, 0.36, 1)
          both;
      `}

    ${({ $atBottom }) =>
      $atBottom &&
      `
        position: absolute;
        top: auto;
        right: auto;
        bottom: 0;
        left: 0;
        width: 100%;
        height: 100dvh;
        max-height: 100dvh;
        z-index: 20;
      `}
  }

                                                                         
  &.order-summary-panel > .order-summary-scroll {
    display: block;
    flex: 1 1 0;
    width: 100%;
    min-width: 0;
    min-height: 0;
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior-y: auto;
    scrollbar-width: none;
    touch-action: pan-y;
  }

  &.order-summary-panel > .order-summary-scroll::-webkit-scrollbar {
    width: 6px;
  }
  &.order-summary-panel > .order-summary-scroll::-webkit-scrollbar-thumb {
    border-radius: 8px;
    background: var(--color-border);
  }

                                                
  &.order-summary-panel > button {
    flex: 0 0 auto;
    width: calc(100% - 28px);
    min-width: 0;
    margin: 12px 14px 14px;
  }

                                                               
  @media (max-width: 1023px) {
    border-radius: 12px;
    &.mobile-hidden {
      display: none;
    }
    &.mobile-active {
      display: flex;
    }
    &.order-products-panel {
      height: auto;
      overflow: visible;
    }
    &.order-summary-panel {
      position: relative;
      top: auto;
      right: auto;
      bottom: auto;
      left: auto;
      width: 100%;
      height: auto;
      max-height: none;
      overflow: visible;
      border-radius: 12px;
    }
    &.order-summary-panel > .order-summary-scroll {
      flex: 0 1 auto;
      min-height: 0;
      overflow: visible;
    }
  }
`;

export const OrderSummaryAnchor = styled.div`
    
  position: relative;
  display: flex;
  flex-direction: column;
  align-self: stretch;
  width: 100%;
  height: auto;
  min-height: 100dvh;
  min-width: 0;
  box-sizing: border-box;
  overflow: visible;

  @media (max-width: 1023px) {
    height: auto;
    min-height: 0;
    &.mobile-hidden {
      display: none;
    }
    &.mobile-active {
      display: block;
    }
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

