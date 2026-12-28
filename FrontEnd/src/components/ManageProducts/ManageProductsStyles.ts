import styled from "styled-components";

export const ContainerManageProducts = styled.div`
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 22px;
  box-sizing: border-box;
  color: var(--color-text);
  padding: 2px 0 24px;

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  .products-feedback {
    margin: 0;
    padding: 13px 16px;
    border: 1px solid var(--color-border);
    border-radius: 12px;
    font-size: 13px;
    font-weight: 600;
  }

  .products-feedback.error {
    color: var(--color-danger, #b42318);
    background: var(--color-danger-soft, #fff1f0);
    border-color: var(--color-danger-border, #f3c4c0);
  }

  .category-strip {
    display: flex;
    align-items: stretch;
    gap: 8px;
    width: 100%;
    min-width: 0;
    padding: 2px 1px 8px;
    overflow-x: auto;
    overscroll-behavior-inline: contain;
    scrollbar-width: thin;
    scrollbar-color: var(--color-border) transparent;

    &::-webkit-scrollbar {
      height: 5px;
    }

    &::-webkit-scrollbar-thumb {
      background: var(--color-border);
      border-radius: 999px;
    }

    button {
      flex: 0 0 auto;
      min-height: 42px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 0 14px;
      border: 1px solid var(--color-border);
      border-radius: 11px;
      background: var(--color-surface);
      color: var(--color-text-light);
      font-size: 12px;
      font-weight: 650;
      white-space: nowrap;
      cursor: pointer;
      transition: background 160ms ease, border-color 160ms ease,
        color 160ms ease, transform 160ms ease;

      svg {
        width: 17px;
        height: 17px;
        flex: 0 0 auto;
      }

      small {
        color: inherit;
        opacity: 0.72;
        font-size: 11px;
        font-weight: 700;
      }

      &:hover {
        color: var(--color-primary);
        border-color: var(--color-primary);
        background: var(--color-primary-soft);
      }

      &:focus-visible {
        outline: 3px solid var(--color-primary-soft);
        outline-offset: 2px;
      }

      &.selected {
        color: var(--color-white);
        background: var(--color-primary);
        border-color: var(--color-primary);

        small {
          opacity: 0.85;
        }
      }
    }
  }

  .product-catalog-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(225px, 1fr));
    align-items: stretch;
    gap: 16px;
    width: 100%;
    min-width: 0;
  }

  .product-visual-card {
    min-width: 0;
    display: flex;
    flex-direction: column;
    overflow: visible;
    background: var(--color-surface);
    border: 1px solid var(--color-border);
    border-radius: 15px;
    cursor: pointer;
    transition: border-color 180ms ease, box-shadow 180ms ease,
      transform 180ms ease;

    &:hover {
      border-color: var(--color-primary);
      box-shadow: 0 8px 24px rgba(20, 30, 24, 0.08);
      transform: translateY(-2px);
    }

    &:focus-within {
      border-color: var(--color-primary);
    }
  }

  .product-visual-image {
    position: relative;
    height: 174px;
    min-height: 174px;
    overflow: visible;
    border-radius: 14px 14px 0 0;
    background: var(--color-background, var(--color-surface));

    > img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 14px 14px 0 0;
    }

    &::after {
      content: "";
      position: absolute;
      inset: auto 0 0;
      height: 46px;
      pointer-events: none;
      border-radius: 0 0 0 0;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.16));
    }
  }

  .stock-badge {
    position: absolute;
    z-index: 1;
    left: 11px;
    bottom: 11px;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    min-height: 27px;
    padding: 0 9px;
    border: 1px solid transparent;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 750;
    letter-spacing: 0.01em;
    backdrop-filter: blur(8px);

    svg {
      width: 13px;
      height: 13px;
    }

    &.available {
      color: var(--color-success, #18794e);
      background: var(--color-success-soft, rgba(235, 249, 241, 0.94));
      border-color: var(--color-success-border, rgba(24, 121, 78, 0.16));
    }

    &.unavailable {
      color: var(--color-danger, #b42318);
      background: var(--color-danger-soft, rgba(255, 241, 240, 0.95));
      border-color: var(--color-danger-border, rgba(180, 35, 24, 0.16));
    }

    &.low {
      color: var(--color-warning);
      background: var(--color-warning-soft);
      border-color: var(--color-border-strong);
    }
  }

  .product-edit {
    position: absolute;
    z-index: 3;
    top: 9px;
    right: 9px;
    width: 35px;
    height: 35px;
    display: grid;
    place-items: center;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.7);
    border-radius: 10px;
    color: var(--color-primary);
    background: rgba(255, 255, 255, 0.94);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    cursor: pointer;
    transition: background 160ms ease, transform 160ms ease;

    svg {
      width: 21px;
      height: 21px;
    }

    &:hover {
      background: var(--color-white);
      transform: scale(1.04);
    }

    &:focus-visible {
      outline: 3px solid var(--color-primary-soft);
      outline-offset: 2px;
    }
  }

  .product-card-menu {
    position: absolute;
    z-index: 5;
    top: 49px;
    right: 9px;
    width: min(190px, calc(100% - 18px));
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 6px;
    border: 1px solid var(--color-border);
    border-radius: 11px;
    background: var(--color-surface);
    box-shadow: 0 12px 28px rgba(20, 30, 24, 0.16);

    button {
      width: 100%;
      min-height: 36px;
      padding: 8px 10px;
      border: 0;
      border-radius: 7px;
      color: var(--color-text);
      background: transparent;
      text-align: left;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;

      &:hover {
        color: var(--color-primary);
        background: var(--color-primary-soft);
      }

      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: -2px;
      }
    }
  }

  .product-visual-content {
    min-width: 0;
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 8px;
    padding: 14px 15px 15px;

    h3 {
      margin: 0;
      overflow: hidden;
      color: var(--color-text);
      font-size: 14px;
      font-weight: 750;
      line-height: 1.35;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .product-description {
      min-height: 17px;
      margin: 0;
      overflow: hidden;
      color: var(--color-text-light);
      font-size: 11px;
      font-weight: 500;
      line-height: 1.45;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  }

  .product-visual-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: 5px;
    padding-top: 11px;
    border-top: 1px solid var(--color-border);

    strong {
      color: var(--color-primary);
      font-size: 17px;
      font-weight: 800;
      letter-spacing: -0.03em;
      white-space: nowrap;
    }

    span {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: var(--color-text-light);
      font-size: 10px;
      font-weight: 650;
      white-space: nowrap;

      svg {
        width: 14px;
        height: 14px;
        color: var(--color-primary);
      }
    }
  }

  .product-catalog-grid[data-view="list"] {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: stretch;
    gap: 12px;
    width: 100%;
    max-width: 1240px;
    margin-inline: auto;
  }

  .product-catalog-grid[data-view="list"] .product-visual-card {
    min-height: 104px;
    height: 104px;
    flex-direction: row;
    overflow: hidden;
    border-radius: 12px;
  }

  .product-catalog-grid[data-view="list"] .product-visual-image {
    width: 104px;
    min-width: 104px;
    height: 104px;
    min-height: 104px;
    border-radius: 11px 0 0 11px;

    > img {
      border-radius: 11px 0 0 11px;
    }

    &::after { display: none; }

    .stock-badge {
      left: 5px;
      bottom: 5px;
      min-height: 20px;
      padding: 0 6px;
      font-size: 8px;

      svg { width: 10px; height: 10px; }
    }

    .product-edit {
      top: 5px;
      right: 5px;
      width: 27px;
      height: 27px;

      svg { width: 17px; height: 17px; }
    }
  }

  .product-catalog-grid[data-view="list"] .product-visual-content {
    min-width: 0;
    display: flex;
    flex: 1;
    flex-direction: column;
    align-items: stretch;
    justify-content: center;
    gap: 5px;
    padding: 10px 12px;

    h3 {
      flex: 0 1 auto;
      font-size: 13px;
      line-height: 1.25;
      white-space: nowrap;
    }

    .product-description {
      flex: 0 1 auto;
      min-height: 0;
      font-size: 10px;
    }
  }

  .product-catalog-grid[data-view="list"] .product-visual-footer {
    flex: 0 0 auto;
    min-width: 0;
    margin: 2px 0 0;
    padding: 6px 0 0;
    border-top: 1px solid var(--color-border);
    border-left: 0;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 8px;

    strong { font-size: 14px; }
    span { font-size: 9px; }
  }

  .product-empty {
    grid-column: 1 / -1;
    min-height: 180px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 28px;
    border: 1px dashed var(--color-border);
    border-radius: 14px;
    color: var(--color-text-light);
    background: var(--color-surface);
    text-align: center;
    font-size: 13px;
    font-weight: 600;
  }

  @media (max-width: 760px) {
    gap: 16px;

    .product-catalog-grid[data-view="list"] .product-visual-image {
      width: 86px;
      min-width: 86px;
      height: 100px;
      min-height: 100px;
    }

    .product-catalog-grid[data-view="list"] .product-visual-card {
      height: 100px;
      min-height: 100px;
    }

    .product-catalog-grid[data-view="list"] .product-visual-content {
      gap: 4px;
      padding: 8px;
    }

    .product-catalog-grid[data-view="list"] .product-visual-footer {
      width: 100%;
      min-width: 0;
      margin: 1px 0 0;
      padding: 5px 0 0;
      border-left: 0;
      border-top: 1px solid var(--color-border);
      align-items: center;
      flex-direction: row;
    }

    .product-catalog-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 11px;
    }

    .product-visual-image {
      height: 145px;
      min-height: 145px;
    }

    .product-visual-content {
      gap: 7px;
      padding: 11px;

      h3 {
        font-size: 12px;
      }

      .product-description {
        font-size: 10px;
      }
    }

    .product-visual-footer {
      align-items: flex-start;
      flex-direction: column;
      gap: 6px;

      strong {
        font-size: 15px;
      }
    }
  }

  @media (max-width: 420px) {
    .product-catalog-grid[data-view="list"] {
      grid-template-columns: 1fr;
      max-width: 520px;
    }

    .product-catalog-grid[data-view="list"] .product-visual-card {
      height: 96px;
      min-height: 96px;
    }

    .product-catalog-grid[data-view="list"] .product-visual-image {
      width: 96px;
      min-width: 96px;
      height: 96px;
      min-height: 96px;
    }

    .product-catalog-grid[data-view="list"] .product-visual-content {
      padding: 7px 9px;
    }

    .product-catalog-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }

    .product-visual-image {
      height: 122px;
      min-height: 122px;
    }

    .product-visual-content {
      padding: 9px;

      h3 {
        font-size: 11px;
      }
    }

    .product-edit {
      top: 6px;
      right: 6px;
      width: 31px;
      height: 31px;
    }

    .stock-badge {
      left: 6px;
      bottom: 6px;
      min-height: 23px;
      padding: 0 7px;
      font-size: 9px;
    }
  }
`;

export const ViewSwitch = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  min-height: 42px;
  padding: 3px;
  border: 1px solid var(--color-border);
  border-radius: 11px;
  background: var(--color-background, var(--color-surface));
`;

export const ViewButton = styled.button<{ $active: boolean }>`
  width: 38px;
  height: 34px;
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 8px;
  color: ${({ $active }) => $active ? "var(--color-white)" : "var(--color-text-secondary)"};
  background: ${({ $active }) => $active ? "var(--color-primary)" : "transparent"};
  cursor: pointer;
  transition: background var(--transition-fast), color var(--transition-fast);

  svg { width: 19px; height: 19px; }
  &:hover { color: ${({ $active }) => $active ? "var(--color-white)" : "var(--color-primary)"}; }
  &:focus-visible { outline: 3px solid var(--color-primary-soft); outline-offset: 2px; }
`;

export const Filter = styled.div`
  width: 100%;
  min-width: 0;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 9px;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: 15px;
  background: var(--color-surface);
  box-shadow: 0 3px 12px rgb(24 58 48 / 4%);

  .product-search {
    min-width: 190px;
    flex: 1 1 260px;
    width: auto;
  }

  button.new-product,
  button.bulk-stock,
  button.print-products {
    min-height: 42px;
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 0 12px;
    border: 1px solid transparent;
    border-radius: 10px;
    font-family: inherit;
    font-size: 11px;
    font-weight: 700;
    white-space: nowrap;
    cursor: pointer;
    transition: background 160ms ease, border-color 160ms ease, color 160ms ease, transform 160ms ease;

    svg { width: 16px; height: 16px; flex: 0 0 auto; }
    &:active { transform: translateY(1px); }
    &:focus-visible { outline: 3px solid var(--color-primary-soft); outline-offset: 2px; }
  }

  button.new-product {
    color: var(--color-white);
    background: var(--color-primary);
    &:hover { background: var(--color-primary-hover); }
  }

  button.bulk-stock,
  button.print-products {
    color: var(--color-primary);
    background: var(--color-background, var(--color-surface));
    border-color: var(--color-border);
    &:hover { background: var(--color-primary-soft); border-color: var(--color-primary); }
  }

  @media (max-width: 1180px) {
    flex-wrap: wrap;
    .product-search { flex: 1 1 42%; }
  }

  @media (max-width: 700px) {
    gap: 8px;
    padding: 10px;
    flex-wrap: wrap;

    .product-search { min-width: 100%; flex-basis: 100%; }

    button.new-product,
    button.bulk-stock,
    button.print-products { flex: 1 1 auto; }

    ${ViewSwitch} { margin-left: auto; }
  }

  @media (max-width: 420px) {
    button.new-product,
    button.bulk-stock,
    button.print-products { flex: 1 1 calc(50% - 5px); }
    ${ViewSwitch} { margin-left: 0; }
  }
`;

export const FilterControl = styled.div`
  position: relative;
  flex: 0 0 auto;
`;

export const FilterToggle = styled.button`
  min-height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 0 13px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  color: var(--color-text);
  background: var(--color-background, var(--color-surface));
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
  cursor: pointer;

  > svg { width: 17px; height: 17px; color: var(--color-primary); }
  > span {
    max-width: 145px;
    overflow: hidden;
    color: var(--color-text-secondary);
    font-size: 10px;
    font-weight: 600;
    text-overflow: ellipsis;
  }

  &:hover { border-color: var(--color-primary); background: var(--color-primary-soft); }
  &:focus-visible { outline: 3px solid var(--color-primary-soft); outline-offset: 2px; }
`;

export const FilterPopover = styled.div`
  position: absolute;
  z-index: 20;
  top: calc(100% + 8px);
  left: 0;
  width: 230px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  border: 1px solid var(--color-border);
  border-radius: 13px;
  background: var(--color-surface);
  box-shadow: 0 14px 34px rgba(20, 30, 24, 0.16);

  > button {
    align-self: flex-start;
    padding: 2px 0;
    border: 0;
    color: var(--color-primary);
    background: transparent;
    font: inherit;
    font-size: 11px;
    font-weight: 750;
    cursor: pointer;
  }
`;

export const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;

  label {
    color: var(--color-text-secondary);
    font-size: 10px;
    font-weight: 750;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  select {
    width: 100%;
    height: 38px;
    padding: 0 10px;
    border: 1px solid var(--color-border);
    border-radius: 9px;
    color: var(--color-text);
    background: var(--color-background, var(--color-surface));
    font-family: inherit;
    font-size: 12px;
    cursor: pointer;
  }
`;

export const AddProductButton = styled.button`
  min-height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 16px;
  border: 1px solid transparent;
  border-radius: 10px;
  color: var(--color-white);
  background: var(--color-primary);
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: background 160ms ease, transform 160ms ease;

  &:hover {
    background: var(--color-primary-hover);
  }

  &:active {
    transform: translateY(1px);
  }

  &:focus-visible {
    outline: 3px solid var(--color-primary-soft);
    outline-offset: 2px;
  }

  svg {
    width: 16px;
    height: 16px;
  }

  @media (max-width: 480px) {
    width: 100%;
  }
`;
