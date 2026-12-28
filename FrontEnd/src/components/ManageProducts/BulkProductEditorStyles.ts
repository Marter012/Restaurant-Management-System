import styled from "styled-components";

export const DisabledWidth = styled.div`
  width: 100%;
  min-height: 250px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
  color: var(--color-text-secondary);
  text-align: center;
`;

export const BulkEditorContainer = styled.div`
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
  color: var(--color-text);
  box-sizing: border-box;

  .bulk-editor-error {
    margin: 0;
    padding: 11px 14px;
    border: 1px solid
      color-mix(in srgb, var(--color-danger) 25%, var(--color-border));
    border-radius: 11px;
    background: var(--color-danger-soft);
    color: var(--color-danger);
    font-size: 0.84rem;
    line-height: 1.4;
  }

  .bulk-editor-hint {
    display: none;
  }
`;

export const BulkEditorToolbar = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: minmax(210px, 1.15fr) minmax(210px, 1fr) auto;
  align-items: center;
  gap: 12px;
  box-sizing: border-box;

  .category-control,
  .search-control {
    min-width: 0;
    height: 52px;
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 0 14px;
    border: 1px solid var(--color-border);
    border-radius: 13px;
    background: var(--color-surface);
    color: var(--color-text-secondary);
  }

  .category-control > svg {
    flex: 0 0 auto;
    font-size: 22px;
    color: var(--color-text-secondary);
  }
  .category-control select,
  .search-control input {
    width: 100%;
    min-width: 0;
    height: 100%;
    border: 0;
    outline: 0;
    background: transparent;
    color: var(--color-text);
    font: 600 0.9rem var(--font-family-base);
  }
  .category-control select {
    cursor: pointer;
  }
  .search-control svg {
    flex: 0 0 auto;
    font-size: 22px;
  }
  .search-control input::placeholder {
    color: var(--color-text-secondary);
  }
  .category-control:focus-within,
  .search-control:focus-within {
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px
      color-mix(in srgb, var(--color-accent) 13%, transparent);
  }

  .edit-modes {
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .edit-modes-label {
    color: var(--color-text-secondary);
    font-size: 0.78rem;
    font-weight: 800;
    text-transform: uppercase;
  }
  .mode-toggle {
    min-height: 48px;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 0 11px;
    border: 1px solid var(--color-border);
    border-radius: 12px;
    background: var(--color-surface);
    color: var(--color-text-secondary);
    font-size: 0.82rem;
    font-weight: 800;
    white-space: nowrap;
    cursor: pointer;
  }
  .mode-toggle.is-active {
    border-color: color-mix(
      in srgb,
      var(--color-success) 35%,
      var(--color-border)
    );
    background: var(--color-primary-soft);
    color: var(--color-primary);
  }
  .mode-toggle > svg {
    font-size: 19px;
    color: var(--color-primary);
  }
  .mode-toggle input {
    accent-color: var(--color-primary);
    width: 17px;
    height: 17px;
    margin: 0 0 0 2px;
  }

  @media (max-width: 1050px) {
    grid-template-columns: 1fr 1fr;
    .edit-modes {
      grid-column: 1 / -1;
      justify-content: flex-end;
    }
  }
  @media (max-width: 650px) {
    grid-template-columns: 1fr;
    .edit-modes {
      grid-column: auto;
      justify-content: stretch;
      flex-wrap: wrap;
    }
    .mode-toggle {
      flex: 1;
      justify-content: center;
    }
  }
`;

export const BulkEditorListTable = styled.div`
  width: 100%;
  min-width: 0;
  max-height: 56vh;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 1px 4px 5px 1px;
  box-sizing: border-box;
  scrollbar-width: thin;
  scrollbar-color: var(--color-accent) var(--color-surface-muted);

  .bulk-empty {
    margin: 0;
    padding: 34px 16px;
    border: 1px dashed var(--color-border);
    border-radius: 13px;
    color: var(--color-text-secondary);
    text-align: center;
    font-size: 0.9rem;
  }
`;

export const BulkEditorListRow = styled.div`
  width: 100%;
  min-width: 0;
  min-height: 104px;
  display: grid;
  grid-template-columns: minmax(285px, 1.55fr) minmax(300px, 1fr) minmax(
      300px,
      1fr
    );
  align-items: center;
  gap: 0;
  margin: 0;
  padding: 11px 14px;
  box-sizing: border-box;
  border: 1px solid
    color-mix(in srgb, var(--color-primary) 9%, var(--color-border));
  border-radius: 18px;
  background: var(--color-surface);
  transition:
    border-color 150ms ease,
    background 150ms ease,
    box-shadow 150ms ease;

  &:hover {
    border-color: color-mix(
      in srgb,
      var(--color-primary) 25%,
      var(--color-border)
    );
  }

  &.is-selected {
    border-color: color-mix(
      in srgb,
      var(--color-primary) 34%,
      var(--color-border)
    );
    background: color-mix(
      in srgb,
      var(--color-primary-soft) 62%,
      var(--color-surface)
    );
    box-shadow: inset 3px 0 0 var(--color-primary);
  }

  .bulk-product-cell {
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 13px;
    padding: 0 16px 0 5px;
    text-align: left;
  }

  .bulk-product-checkbox {
    appearance: none;
    flex: 0 0 28px;
    width: 28px;
    height: 28px;
    display: grid;
    place-items: center;
    margin: 0;
    border: 1px solid var(--color-border-strong);
    border-radius: 7px;
    background: var(--color-white);
    cursor: pointer;
  }
  .bulk-product-checkbox::after {
    content: "✓";
    color: var(--color-white);
    font-size: 18px;
    font-weight: 900;
    transform: scale(0);
  }
  .bulk-product-checkbox:checked {
    border-color: var(--color-primary);
    background: var(--color-primary);
  }
  .bulk-product-checkbox:checked::after {
    transform: scale(1);
  }

  .bulk-product-cell img {
    flex: 0 0 86px;
    width: 86px;
    height: 82px;
    border-radius: 15px;
    object-fit: cover;
    background: var(--color-surface-muted);
  }
  .product-copy {
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 6px;
  }
  .product-copy strong {
    min-width: 0;
    max-width: 100%;
    color: var(--color-text);
    font-size: 1.08rem;
    font-weight: 850;
    line-height: 1.2;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .product-copy span {
    width: fit-content;
    max-width: 100%;
    padding: 5px 12px;
    border-radius: 999px;
    background: var(--color-primary-soft);
    color: var(--color-primary);
    font-size: 0.82rem;
    font-weight: 700;
    line-height: 1.1;
  }

  .bulk-metric-cell {
    min-width: 0;
    min-height: 70px;
    display: grid;
    grid-template-columns: minmax(130px, 1fr) minmax(110px, 145px);
    align-items: center;
    gap: 13px;
    padding: 0 15px 0 21px;
    border-left: 1px solid
      color-mix(in srgb, var(--color-primary) 18%, var(--color-border));
  }
  .metric-heading {
    min-width: 0;
    display: flex;
    align-items: flex-start;
    gap: 12px;
  }
  .metric-heading > svg {
    flex: 0 0 28px;
    width: 28px;
    height: 28px;
    margin-top: 1px;
    color: var(--color-primary);
    font-size: 28px;
  }
  .metric-copy {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .metric-copy strong {
    color: var(--color-text);
    font-size: 1.08rem;
    font-weight: 850;
    line-height: 1.15;
  }
  .metric-copy span {
    color: var(--color-text-secondary);
    font-size: 0.88rem;
    font-weight: 600;
    line-height: 1.25;
    white-space: nowrap;
  }

  .value-input {
    width: 100%;
    min-width: 0;
    height: 56px;
    box-sizing: border-box;
    padding: 0 13px;
    border: 1px solid var(--color-border);
    border-radius: 14px;
    background: var(--color-white);
    color: var(--color-text);
    font: 700 1rem var(--font-family-base);
    text-align: left;
    outline: none;
    font-variant-numeric: tabular-nums;
    box-shadow: 0 1px 2px color-mix(in srgb, var(--color-text) 5%, transparent);
  }
  .value-input:focus-visible {
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px
      color-mix(in srgb, var(--color-accent) 14%, transparent);
  }
  .value-input:disabled {
    background: var(--color-surface-muted);
    color: var(--color-text-secondary);
    cursor: not-allowed;
  }
  .price-input-wrap {
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 7px;
  }
  .price-input-wrap > span {
    color: var(--color-primary);
    font-size: 1.05rem;
    font-weight: 850;
  }
  .price-input-wrap .value-input {
    flex: 1;
  }

  @media (max-width: 1100px) {
    grid-template-columns: minmax(240px, 1.2fr) minmax(250px, 1fr) minmax(
        250px,
        1fr
      );
    .bulk-metric-cell {
      grid-template-columns: minmax(105px, 1fr) minmax(90px, 120px);
      gap: 9px;
      padding-left: 13px;
      padding-right: 10px;
    }
    .metric-heading {
      gap: 8px;
    }
    .metric-heading > svg {
      flex-basis: 24px;
      width: 24px;
      height: 24px;
      font-size: 24px;
    }
    .metric-copy span {
      white-space: normal;
    }
  }

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
    gap: 0;
    padding: 12px;
    .bulk-product-cell {
      padding: 0 0 12px;
    }
    .bulk-metric-cell {
      border-left: 0;
      border-top: 1px solid var(--color-border);
      padding: 12px 0;
    }
  }
`;

export const BulkEditorFooterActions = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 14px;
  .footer-cancel {
    margin-right: auto;
  }
  .footer-buttons {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
  }
  @media (max-width: 700px) {
    flex-wrap: wrap;
    .footer-cancel {
      margin-right: 0;
    }
    .footer-buttons {
      width: 100%;
    }
  }
`;

export const BulkEditorFooterSummary = styled.div`
  min-width: 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  color: var(--color-text-secondary);
  font-size: 0.84rem;
  font-weight: 700;
  .summary-count {
    display: inline-grid;
    place-items: center;
    min-width: 40px;
    height: 40px;
    padding: 0 8px;
    border-radius: 11px;
    background: var(--color-primary-soft);
    color: var(--color-primary);
    font-size: 1rem;
    font-weight: 900;
    font-variant-numeric: tabular-nums;
  }
  .summary-changes {
    padding: 5px 8px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--color-accent) 13%, transparent);
    color: var(--color-primary);
    font-size: 0.72rem;
    font-weight: 800;
  }
`;

export const BulkEditorButton = styled.button<{ $secondary?: boolean }>`
  min-height: 48px;
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 0 18px;
  border: 1px solid
    ${({ $secondary }) => ($secondary ? "var(--color-border)" : "transparent")};
  border-radius: 12px;
  background: ${({ $secondary }) =>
    $secondary ? "var(--color-white)" : "var(--color-primary)"};
  color: ${({ $secondary }) =>
    $secondary ? "var(--color-text-secondary)" : "var(--color-white)"};
  font: 800 0.86rem var(--font-family-base);
  white-space: nowrap;
  cursor: pointer;
  &:hover:not(:disabled) {
    filter: brightness(1.06);
    transform: translateY(-1px);
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  @media (max-width: 700px) {
    width: 100%;
    min-width: 0;
    padding: 0 10px;
    font-size: 0.78rem;
  }
`;
