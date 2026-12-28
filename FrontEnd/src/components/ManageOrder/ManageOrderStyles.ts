import styled from "styled-components";
import { TableRow } from "../Tables/ListTableStyles.ts";

const desktopColumns = `
  minmax(72px, 0.68fr)
  minmax(112px, 1.05fr)
  minmax(76px, 0.68fr)
  minmax(104px, 0.9fr)
  minmax(112px, 1fr)
  minmax(100px, 0.9fr)
  minmax(58px, 0.5fr)
`;

const tabletColumns = `
  minmax(76px, 0.75fr)
  minmax(100px, 0.95fr)
  minmax(112px, 1.05fr)
  minmax(100px, 0.95fr)
  minmax(56px, 0.5fr)
`;

const mobileColumns = `
  minmax(66px, 0.78fr)
  minmax(88px, 1fr)
  minmax(100px, 1.08fr)
  minmax(48px, 0.5fr)
`;

export const ContainerManageOrders = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;

  .orders-topbar {
    display: flex;
    justify-content: flex-end;
    width: 100%;
  }

  .create-order-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    min-height: 43px;
    padding: 0 18px;
    border: 1px solid var(--color-primary);
    border-radius: 9px;
    background: var(--color-primary);
    color: var(--color-white);
    font-size: 13px;
    font-weight: 800;
    white-space: nowrap;
    cursor: pointer;
    transition: background 160ms ease, transform 160ms ease;

    &:hover { background: var(--color-primary-hover); }
    &:active { transform: translateY(1px); }
    svg { width: 16px; height: 16px; flex-shrink: 0; }
  }

  .orders-summary {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 14px;
    width: 100%;
  }

  .summary-card {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
    min-height: 88px;
    padding: 15px 17px;
    border: 1px solid var(--color-border);
    border-radius: 15px;
    background: var(--color-surface);
    color: var(--color-text);
    text-align: left;
    cursor: pointer;
    transition: border-color 160ms ease, background 160ms ease, box-shadow 160ms ease;

    &:hover,
    &.selected {
      border-color: var(--color-border-strong);
      box-shadow: 0 5px 16px color-mix(in srgb, var(--color-primary) 7%, transparent);
    }

    &:focus-visible {
      outline: 3px solid color-mix(in srgb, var(--color-accent) 55%, transparent);
      outline-offset: 2px;
    }

    .summary-icon {
      display: grid;
      place-items: center;
      flex: 0 0 48px;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: var(--color-primary-soft);
      color: var(--color-primary);

      svg { width: 25px; height: 25px; }
    }

    .summary-copy {
      display: grid;
      gap: 3px;
      min-width: 0;

      > span {
        color: var(--color-text-secondary);
        font-size: 12px;
        font-weight: 650;
        line-height: 1.3;
      }

      > strong {
        color: var(--color-text);
        font-size: clamp(21px, 2vw, 27px);
        font-weight: 850;
        line-height: 1.05;
        font-variant-numeric: tabular-nums;
      }
    }
  }

  .summary-all { background: color-mix(in srgb, var(--color-primary-soft) 28%, var(--color-surface)); }
  .summary-pending { background: color-mix(in srgb, var(--color-warning-soft) 42%, var(--color-surface)); }
  .summary-pending .summary-icon { background: var(--color-warning-soft); color: var(--color-warning); }
  .summary-active { background: color-mix(in srgb, var(--color-success-soft) 38%, var(--color-surface)); }
  .summary-active .summary-icon { background: var(--color-success-soft); color: var(--color-success); }
  .summary-cancelled { background: color-mix(in srgb, var(--color-danger-soft) 40%, var(--color-surface)); }
  .summary-cancelled .summary-icon { background: var(--color-danger-soft); color: var(--color-danger); }

  .orders-filters {
    display: grid;
    grid-template-columns: minmax(220px, 1fr) minmax(150px, 0.48fr) minmax(150px, 0.48fr) minmax(120px, 0.38fr);
    align-items: center;
    gap: 12px;
    width: 100%;
    min-width: 0;
    padding: 10px;
    border: 1px solid var(--color-border);
    border-radius: 13px;
    background: var(--color-surface);
    box-sizing: border-box;
  }

  .orders-search { min-width: 0; width: 100%; }

  .select-filter {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 3px;
    min-width: 0;

    > span {
      padding-left: 2px;
      color: var(--color-text-secondary);
      font-size: 10px;
      font-weight: 700;
      line-height: 1.2;
    }

    select {
      width: 100%;
      height: 39px;
      min-width: 0;
      padding: 0 10px;
      border: 1px solid var(--color-border);
      border-radius: 8px;
      outline: none;
      background: var(--color-surface);
      color: var(--color-text);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;

      &:focus { border-color: var(--color-accent); }
    }
  }

  .orders-date {
    display: flex;
    align-items: center;
    gap: 9px;
    min-width: 0;
    min-height: 43px;
    padding: 0 11px;
    border: 1px solid var(--color-border);
    border-radius: 9px;
    background: var(--color-surface);
    color: var(--color-primary);

    > svg { width: 20px; height: 20px; flex: 0 0 auto; }
    > span { display: grid; gap: 1px; min-width: 0; }
    small { color: var(--color-text-secondary); font-size: 10px; font-weight: 650; }
    strong { color: var(--color-text); font-size: 12px; font-weight: 750; white-space: nowrap; }
  }

  .table-scroll {
    width: 100%;
    min-width: 0;
    max-width: 100%;
    overflow-x: auto;
    overflow-y: auto;
    border: 1px solid var(--color-border);
    border-radius: 15px;
    background: var(--color-surface);
    box-shadow: 0 7px 22px color-mix(in srgb, var(--color-primary) 8%, transparent);
    scrollbar-width: thin;
    scrollbar-color: var(--color-border-strong) transparent;
  }

  .table-scroll > .table-header {
    grid-template-columns: ${desktopColumns};
    width: 100%;
    min-width: 0;
    gap: 8px;
    padding: 14px 16px;
    border: 0;
    border-bottom: 1px solid var(--color-border-strong);
    border-radius: 0;
    background: var(--color-primary-soft);
    box-shadow: none;

    h4 {
      margin: 0;
      color: var(--color-primary);
      font-size: 10px;
      font-weight: 850;
      letter-spacing: 0.045em;
      text-align: center;
      text-transform: uppercase;
    }
  }

  @media (max-width: 1150px) {
    .orders-summary { gap: 10px; }
    .summary-card { min-height: 78px; padding: 12px; gap: 10px; }
    .summary-card .summary-icon { flex-basis: 42px; width: 42px; height: 42px; }
    .orders-filters { grid-template-columns: minmax(190px, 1fr) minmax(135px, 0.65fr) minmax(135px, 0.65fr); }
    .orders-date { grid-column: 1 / -1; min-height: 36px; }
    .table-scroll > .table-header {
      grid-template-columns: ${tabletColumns};
      h4:nth-child(2), h4:nth-child(3) { display: none; }
    }
  }

  @media (max-width: 760px) {
    gap: 13px;
    .orders-summary { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
    .summary-card { min-height: 72px; padding: 10px; }
    .summary-card .summary-icon { flex-basis: 38px; width: 38px; height: 38px; }
    .summary-card .summary-icon svg { width: 21px; height: 21px; }
    .summary-card .summary-copy > span { font-size: 11px; }
    .summary-card .summary-copy > strong { font-size: 22px; }
    .orders-filters { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
    .orders-search { grid-column: 1 / -1; }
    .orders-topbar .create-order-button { width: 100%; }
    .orders-date { grid-column: auto; }
    .table-scroll > .table-header {
      grid-template-columns: ${mobileColumns};
      h4:nth-child(2), h4:nth-child(3), h4:nth-child(6) { display: none; }
    }
  }

  @media (max-width: 480px) {
    gap: 10px;
    .orders-filters { padding: 8px; gap: 7px; }
    .select-filter select { height: 37px; padding: 0 7px; font-size: 11px; }
    .orders-date { min-height: 37px; padding: 0 8px; }
    .orders-date > svg { width: 17px; height: 17px; }
    .orders-date strong { font-size: 11px; }
    .table-scroll { border-radius: 11px; }
    .table-scroll > .table-header { padding: 11px 7px; gap: 5px; }
    .table-scroll > .table-header h4 { font-size: 9px; }
  }
`;

export const EmptyMessage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 150px;
  padding: 25px;
  box-sizing: border-box;
  color: var(--color-text-secondary);
  font-size: 13px;
  font-weight: 600;
  text-align: center;

  @media (max-width: 600px) { min-height: 120px; padding: 18px; }
`;

export const OrdersTableRow = styled(TableRow)<{ $online?: boolean }>`
  grid-template-columns: ${desktopColumns};
  gap: 8px;
  min-height: 62px;
  margin: 0;
  padding: 11px 16px;
  border: 0;
  border-bottom: 1px solid var(--color-border);
  border-radius: 0;
  background: ${({ $online }) => $online ? "var(--color-surface-muted)" : "var(--color-surface)"};
  border-left: ${({ $online }) => $online ? "3px solid var(--color-success)" : "0"};
  color: var(--color-text);
  box-shadow: none;
  cursor: pointer;
  transition: background 140ms ease;

  &:hover { z-index: 1; background: var(--color-surface-hover); box-shadow: none; }
  &:last-child { border-bottom: 0; }
  &:focus-visible { outline: 2px solid var(--color-accent); outline-offset: -2px; }

  .order-number {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: fit-content;
    padding: 6px 10px;
    border-radius: 20px;
    background: var(--color-surface-hover);
    color: var(--color-primary);
    font-size: 12px;
    font-weight: 850;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  .customer {
    display: block;
    min-width: 0;
    overflow: hidden;
    color: var(--color-text);
    font-size: 12px;
    font-weight: 750;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .online-origin {
    display: inline-flex;
    margin-left: 7px;
    padding: 3px 6px;
    border-radius: 5px;
    background: var(--color-surface-muted);
    color: var(--color-success);
    font-size: 9px;
    font-weight: 900;
    letter-spacing: .05em;
    vertical-align: middle;
  }

  .product-count {
    color: var(--color-text-secondary);
    font-size: 12px;
    font-weight: 700;
    text-align: center;
    white-space: nowrap;
  }

  .total {
    color: var(--color-primary);
    font-size: 12px;
    font-weight: 850;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  .payment-status,
  .order-state {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    justify-self: center;
    width: fit-content;
    max-width: 100%;
    min-width: 76px;
    padding: 6px 10px;
    border: 1px solid transparent;
    border-radius: 999px;
    font-size: 11px;
    font-weight: 800;
    line-height: 1.2;
    white-space: nowrap;
  }

  .payment-status.paid { background: var(--color-success-soft); border-color: color-mix(in srgb, var(--color-success) 55%, transparent); color: var(--color-success); }
  .payment-status.pending { background: var(--color-warning-soft); border-color: color-mix(in srgb, var(--color-warning) 45%, transparent); color: var(--color-warning); }
  .payment-status.partially_paid { background: var(--color-warning-soft); border-color: color-mix(in srgb, var(--color-warning) 45%, transparent); color: var(--color-warning); }
  .payment-status.cancelled { background: var(--color-danger-soft); border-color: color-mix(in srgb, var(--color-danger) 45%, transparent); color: var(--color-danger); }
  .payment-status.unknown { background: var(--color-surface-hover); border-color: var(--color-border); color: var(--color-text-light); }

  .order-state { gap: 7px; min-width: 0; background: var(--color-success-soft); color: var(--color-primary); }
  .order-state i { width: 8px; height: 8px; flex: 0 0 8px; border-radius: 50%; background: var(--color-success); }
  .order-state.cancelled { background: var(--color-danger-soft); color: var(--color-danger); }
  .order-state.cancelled i { background: var(--color-danger); }

  .actions { display: flex; align-items: center; justify-content: center; }
  .order-actions-menu-wrap { display: inline-flex; align-items: center; }
  .order-menu-trigger {
    display: inline-grid;
    place-items: center;
    width: 36px;
    height: 36px;
    min-width: 36px;
    padding: 0;
    border: 1px solid transparent;
    border-radius: 10px;
    background: var(--color-surface-hover);
    color: var(--color-primary);

    &:hover { background: var(--color-primary-soft); border-color: var(--color-border-strong); }
    svg { width: 20px; height: 20px; }
  }

  @media (max-width: 1150px) {
    grid-template-columns: ${tabletColumns};
    > :nth-child(2), > :nth-child(3) { display: none; }
    padding: 11px 10px;
  }

  @media (max-width: 760px) {
    grid-template-columns: ${mobileColumns};
    > :nth-child(2), > :nth-child(3), > :nth-child(6) { display: none; }
    gap: 6px;
    padding: 10px 7px;
    .payment-status { white-space: nowrap; }
    .order-menu-trigger { width: 32px; height: 32px; min-width: 32px; }
  }
`;

export const OrderActionsMenu = styled.div<{ $top: number; $left: number }>`
  position: fixed;
  z-index: 1200;
  top: ${({ $top }) => `${$top}px`};
  left: ${({ $left }) => `${$left}px`};
  display: grid;
  gap: 3px;
  min-width: 188px;
  padding: 6px;
  border: 1px solid var(--color-border);
  border-radius: 11px;
  background: var(--color-surface);
  box-shadow: 0 10px 28px color-mix(in srgb, var(--color-text) 14%, transparent);

  button {
    display: flex;
    align-items: center;
    gap: 9px;
    width: 100%;
    min-height: 37px;
    padding: 8px 10px;
    border: 0;
    border-radius: 7px;
    background: transparent;
    color: var(--color-text);
    text-align: left;
    font: inherit;
    font-size: 12px;
    font-weight: 650;
    white-space: nowrap;
    cursor: pointer;

    svg { width: 16px; height: 16px; color: var(--color-text-secondary); }
    &:hover { background: var(--color-surface-muted); }
    &.danger { color: var(--color-danger); }
    &.danger svg { color: var(--color-danger); }
  }
`;
