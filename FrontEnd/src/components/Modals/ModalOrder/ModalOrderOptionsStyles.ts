import styled from "styled-components";

export const OrderOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  min-width: 0;
  min-height: 0;
  color: var(--color-text);
`;

export const OrderContextBar = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border: 1px solid var(--color-border);
  border-radius: 15px;
  background: var(--color-surface);
  overflow: hidden;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const ContextItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 15px 17px;

  & + & {
    border-left: 1px solid var(--color-border);
  }
  @media (max-width: 700px) {
    padding: 12px 14px;
    & + & {
      border-left: 0;
      border-top: 1px solid var(--color-border);
    }
  }
`;

export const ContextIcon = styled.span`
  display: grid;
  place-items: center;
  flex: 0 0 40px;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 1.25rem;
`;

export const ContextText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  span {
    color: var(--color-text-secondary);
    font-size: 0.75rem;
    font-weight: 650;
  }
  strong {
    color: var(--color-text);
    font-size: 0.94rem;
    font-weight: 800;
    overflow-wrap: anywhere;
  }
  small {
    color: var(--color-text-secondary);
    font-size: 0.75rem;
  }
  strong.active {
    color: var(--color-success);
  }
  strong.inactive {
    color: var(--color-text-secondary);
  }
`;

export const OrderColumns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.65fr) minmax(300px, 0.9fr);
  align-items: stretch;
  gap: 16px;
  min-width: 0;
  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const ProductsPanel = styled.section`
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 350px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-surface);
  overflow: hidden;

  .items-footnote {
    padding: 10px 16px;
    border-top: 1px solid var(--color-border);
    color: var(--color-text-secondary);
    font-size: 0.74rem;
  }
`;

export const PanelTabs = styled.div`
  display: flex;
  align-items: stretch;
  gap: 5px;
  padding: 0 14px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
  @media (max-width: 480px) {
    padding: 0 8px;
  }
`;

export const PanelTab = styled.button<{ $active: boolean }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  padding: 0 13px;
  border: 0;
  background: transparent;
  color: ${({ $active }) =>
    $active ? "var(--color-primary)" : "var(--color-text-secondary)"};
  font: inherit;
  font-size: 0.88rem;
  font-weight: ${({ $active }) => ($active ? 800 : 650)};
  cursor: pointer;
  white-space: nowrap;
  svg {
    font-size: 1.1rem;
  }
  span {
    display: grid;
    place-items: center;
    min-width: 21px;
    height: 21px;
    padding: 0 5px;
    border-radius: 20px;
    background: var(--color-surface-muted);
    color: var(--color-text-secondary);
    font-size: 0.7rem;
  }
  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--color-accent);
  }
  &::after {
    content: "";
    position: absolute;
    right: 8px;
    bottom: -1px;
    left: 8px;
    height: 3px;
    border-radius: 3px 3px 0 0;
    background: ${({ $active }) =>
      $active ? "var(--color-primary)" : "transparent"};
  }
`;

export const PanelContent = styled.div`
  flex: 1;
  min-width: 0;
  padding: 14px;
  .extras-content {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
`;

export const OrderItemList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  min-width: 0;
`;

export const OrderItemCard = styled.article`
  display: flex;
  align-items: flex-start;
  gap: 13px;
  min-width: 0;
  padding: 13px;
  border: 1px solid var(--color-border);
  border-radius: 13px;
  background: var(--color-surface);
  transition:
    border-color 0.18s ease,
    background 0.18s ease;
  &:hover {
    border-color: var(--color-border-strong);
    background: var(--color-surface-hover);
  }
  @media (max-width: 520px) {
    gap: 9px;
    padding: 10px;
  }
`;

export const OrderItemImage = styled.div`
  display: grid;
  place-items: center;
  flex: 0 0 76px;
  width: 76px;
  height: 76px;
  overflow: hidden;
  border-radius: 11px;
  border: 1px solid var(--color-border);
  background: var(--color-surface-muted);
  color: var(--color-accent);
  font-size: 1.8rem;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  @media (max-width: 520px) {
    flex-basis: 58px;
    width: 58px;
    height: 58px;
    font-size: 1.4rem;
  }
`;

export const OrderItemContent = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
`;

export const OrderItemHeading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
  > div {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }
  strong {
    color: var(--color-text);
    font-size: 0.91rem;
    font-weight: 800;
    overflow-wrap: anywhere;
  }
  span {
    color: var(--color-text-secondary);
    font-size: 0.76rem;
  }
  b {
    flex-shrink: 0;
    color: var(--color-text);
    font-size: 0.9rem;
    font-weight: 850;
    white-space: nowrap;
  }
  @media (max-width: 520px) {
    align-items: flex-start;
    strong,
    b {
      font-size: 0.8rem;
    }
  }
`;

export const ItemMetadata = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px 13px;
  color: var(--color-text-secondary);
  font-size: 0.76rem;
  > span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  svg {
    flex-shrink: 0;
    color: var(--color-accent);
    font-size: 0.9rem;
  }
`;

export const ItemChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
`;

export const ItemChip = styled.span<{ $removed?: boolean }>`
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  padding: 4px 8px;
  border-radius: 20px;
  background: ${({ $removed }) =>
    $removed ? "var(--color-danger-soft)" : "var(--color-surface-muted)"};
  color: ${({ $removed }) =>
    $removed ? "var(--color-danger)" : "var(--color-text-secondary)"};
  font-size: 0.68rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`;

export const EmptyOrderDetail = styled.div`
  display: grid;
  place-items: center;
  min-height: 120px;
  padding: 18px;
  border: 1px dashed var(--color-border-strong);
  border-radius: 12px;
  background: var(--color-surface-hover);
  color: var(--color-text-secondary);
  font-size: 0.84rem;
  text-align: center;
`;

export const SummaryPanel = styled.aside`
  min-width: 0;
  padding: 17px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-surface-hover);
  .payment-heading {
    margin-top: 19px;
    padding-top: 17px;
    border-top: 1px solid var(--color-border);
  }
`;

export const SummaryHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--color-primary);
  svg {
    font-size: 1.25rem;
  }
  h3 {
    margin: 0;
    color: var(--color-text);
    font-size: 0.98rem;
    font-weight: 850;
  }
`;

export const SummaryBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  margin-top: 12px;
  &.payment-details {
    margin-top: 8px;
  }
  .no-payment {
    margin: 8px 0;
    color: var(--color-text-secondary);
    font-size: 0.8rem;
  }
  .created-date {
    margin-top: 5px;
    padding-top: 12px;
    border-top: 1px solid var(--color-border);
  }
`;

export const SummaryRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
  padding: 8px 0;
  > span {
    color: var(--color-text-secondary);
    font-size: 0.83rem;
  }
  > strong {
    color: var(--color-text);
    font-size: 0.86rem;
    font-weight: 800;
    text-align: right;
    overflow-wrap: anywhere;
  }
  > strong.discount {
    color: var(--color-danger);
  }
  .payment-status {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: var(--color-success);
  }
  .payment-status.pending,
  .payment-status.partially_paid {
    color: var(--color-warning);
  }
  .payment-status.cancelled {
    color: var(--color-danger);
  }
  .payment-status svg {
    font-size: 0.95rem;
  }
  &.created-date > span {
    display: inline-flex;
    align-items: center;
    gap: 7px;
  }
  &.created-date svg {
    font-size: 1rem;
  }
`;

export const SummaryTotal = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 8px;
  padding: 13px 14px;
  border-radius: 12px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  span {
    font-size: 0.95rem;
    font-weight: 850;
  }
  strong {
    font-size: 1.18rem;
    font-weight: 900;
    text-align: right;
  }
`;

export const PaymentRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 0;
  border-bottom: 1px solid var(--color-border);
  > span {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--color-text-secondary);
    font-size: 0.82rem;
  }
  > strong {
    color: var(--color-text);
    font-size: 0.84rem;
    font-weight: 800;
  }
`;

export const PaymentIcon = styled.span`
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 0.95rem;
`;

export const ObservationContent = styled.p`
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin: 0;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: 11px;
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 0.83rem;
  line-height: 1.55;
  overflow-wrap: anywhere;
  svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: var(--color-primary);
  }
`;

export const DiscountBadge = styled.strong`
  padding: 4px 8px;
  border-radius: 8px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 0.76rem;
  font-weight: 800;
`;

export const SectionEyebrow = styled.span`
  display: block;
  margin: 5px 0 2px;
  color: var(--color-text-light);
  font-size: 0.67rem;
  font-weight: 850;
  letter-spacing: 0.07em;
`;

export const OrderHeaderStatus = styled.span<{ $status: string }>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  flex: 0 0 auto;
  padding: 9px 15px;
  border: 1px solid color-mix(in srgb, var(--color-white) 20%, transparent);
  border-radius: 999px;
  background: ${({ $status }) =>
    $status === "paid"
      ? "#DCEEDB"
      : $status === "cancelled"
        ? "#F6E1DE"
        : "#F5EBCF"};
  color: ${({ $status }) =>
    $status === "paid"
      ? "#185B32"
      : $status === "cancelled"
        ? "#963E35"
        : "#785B16"};
  font-size: 0.82rem;
  font-weight: 850;
  white-space: nowrap;
  svg {
    font-size: 1rem;
  }
`;

export const OrderModalActionButton = styled.button<{
  $variant?: "primary" | "danger" | "secondary";
}>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 17px;
  border: 1px solid
    ${({ $variant }) =>
      $variant === "primary"
        ? "var(--color-primary)"
        : $variant === "danger"
          ? "var(--color-danger)"
          : "var(--color-border-strong)"};
  border-radius: 11px;
  background: ${({ $variant }) =>
    $variant === "primary" ? "var(--color-primary)" : "transparent"};
  color: ${({ $variant }) =>
    $variant === "primary"
      ? "var(--color-white)"
      : $variant === "danger"
        ? "var(--color-danger)"
        : "var(--color-text)"};
  font: inherit;
  font-size: 0.82rem;
  font-weight: 800;
  cursor: pointer;
  transition:
    background 0.18s ease,
    border-color 0.18s ease,
    transform 0.18s ease;
  &:hover:not(:disabled) {
    background: ${({ $variant }) =>
      $variant === "primary"
        ? "var(--color-primary-hover)"
        : $variant === "danger"
          ? "var(--color-danger-soft)"
          : "var(--color-surface-hover)"};
  }
  &:active:not(:disabled) {
    transform: translateY(1px);
  }
  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
  @media (max-width: 600px) {
    min-width: 0;
    padding: 0 10px;
    font-size: 0.75rem;
  }
`;
