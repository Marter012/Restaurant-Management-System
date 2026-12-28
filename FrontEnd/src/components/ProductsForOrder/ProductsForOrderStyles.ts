import styled from "styled-components";

export const ProductsSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: clamp(10px, 1.2vw, 16px);

  border: 1px solid var(--color-border);
  border-radius: 15px;
  background: var(--color-surface);
  box-shadow: var(--shadow-md);

  overflow: visible;

  height: 100%;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  align-content: start;
  gap: 14px;
  padding: 3px 2px 16px 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  box-shadow: none;
  scrollbar-width: thin;
  scrollbar-color: var(--color-border-strong) transparent;
`;

export const ProductsHeader = styled.header`
  display: grid;
  grid-template-columns: minmax(130px, 0.65fr) minmax(220px, 1fr);
  align-items: center;
  gap: 14px;

  h3 {
    margin: 0;
    color: var(--color-text);
    font-size: clamp(1.2rem, 1.8vw, 1.55rem);
    font-weight: 850;
    letter-spacing: -0.035em;
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 9px;
  }
`;

export const ProductsToolbar = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(190px, 0.8fr);
  align-items: center;
  gap: 12px;
  width: 100%;
  min-width: 0;

  @media (max-width: 650px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  grid-template-columns: minmax(0, 1fr) minmax(190px, 0.62fr);
  gap: 12px;
  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  min-width: 0;
  height: 50px;
  box-sizing: border-box;

  padding: 0 17px;

  border: 1px solid var(--color-border-strong) !important;
  border-radius: 13px !important;

  background: var(--color-surface) !important;
  color: var(--color-text);

  font-size: 0.95rem;
  font-weight: 500;

  transition:
    border-color 180ms ease,
    box-shadow 180ms ease,
    background 180ms ease;

  &::placeholder {
    color: var(--color-text-light);
  }

  &:hover {
    border-color: var(--color-accent) !important;
  }

  &:focus {
    outline: none;
    border-color: var(--color-accent) !important;
    box-shadow: 0 0 0 3px var(--color-primary-soft);
  }
`;

export const CategorySelect = styled.select`
  width: 100%;
  min-width: 0;
  height: 50px;
  box-sizing: border-box;

  padding: 0 15px;

  border: 1px solid var(--color-border-strong) !important;
  border-radius: 13px !important;

  background: var(--color-surface) !important;
  color: var(--color-text);

  font-size: 0.92rem;
  font-weight: 750;

  cursor: pointer;

  transition:
    border-color 180ms ease,
    box-shadow 180ms ease;

  &:hover {
    border-color: var(--color-accent) !important;
  }

  &:focus {
    outline: none;
    border-color: var(--color-accent) !important;
    box-shadow: 0 0 0 3px var(--color-primary-soft);
  }
`;

export const ProductGrid = styled.div`
  display: grid;

  grid-template-columns: repeat(auto-fill, minmax(min(100%, 205px), 1fr));

  grid-auto-rows: minmax(260px, auto);

  align-items: stretch;
  align-content: start;

  gap: 14px;

  width: 100%;
  min-width: 0;
  min-height: 0;

  padding: 2px;

  box-sizing: border-box;

  overflow: visible;

  @media (max-width: 650px) {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 190px), 1fr));

    grid-auto-rows: minmax(225px, auto);
    gap: 13px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    grid-auto-rows: auto;
    gap: 12px;
  }

  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-auto-rows: auto;
  gap: 14px;
  align-content: start;
  @media (max-width: 1320px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (max-width: 1023px) {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 210px), 1fr));
  }
  @media (max-width: 560px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 9px;
  }
  @media (max-width: 390px) {
    grid-template-columns: 1fr;
  }
`;

export const ProductQuantityControls = styled.div`
  display: grid;

  grid-template-columns: 42px minmax(30px, 1fr) 42px;

  align-items: center;
  justify-items: center;

  gap: 8px;

  width: 100%;
  min-width: 0;
  min-height: 44px;

  box-sizing: border-box;

  padding: 4px 6px;

  border: 1px solid var(--color-border);
  border-radius: 11px;

  background: var(--color-surface-hover);

  strong {
    color: var(--color-primary);

    font-size: 1rem;
    font-weight: 900;

    line-height: 1;
  }

  > button {
    display: grid;
    place-items: center;

    width: 38px;
    height: 36px;
    min-height: 36px;

    margin: 0;
    padding: 0;

    border: 1px solid var(--color-accent);
    border-radius: 9px;

    background: var(--color-accent);
    color: var(--color-white);

    font-size: 1.35rem;
    font-weight: 850;

    line-height: 1;

    cursor: pointer;

    transition:
      background 180ms ease,
      transform 180ms ease;

    &:hover:not(:disabled) {
      background: var(--color-primary-hover);
      transform: scale(1.04);
    }

    &:active:not(:disabled) {
      transform: scale(0.94);
    }

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    &:focus-visible {
      outline: 3px solid var(--color-primary-soft);
      outline-offset: 2px;
    }
  }
`;

export const ProductCard = styled.article`
  position: relative;

  display: flex;
  flex-direction: column;
  align-items: stretch;

  width: 100%;
  min-width: 0;
  min-height: 300px;
  height: 100%;

  box-sizing: border-box;

  padding: 11px;

  overflow: hidden;

  border: 1px solid var(--color-border);
  border-radius: 17px;

  background: var(--color-surface);

  box-shadow: var(--shadow-sm);

  transition:
    transform 180ms ease,
    border-color 180ms ease,
    box-shadow 180ms ease;

  &:hover {
    transform: translateY(-3px);

    border-color: var(--color-accent);

    box-shadow: var(--shadow-md);
  }

  .product-header {
    position: relative;

    flex: 0 0 auto;

    width: 100%;

    aspect-ratio: 16 / 9;

    overflow: hidden;

    border-radius: 12px;

    isolation: isolate;

    background: var(--color-surface-hover);
  }

  .product-discount-badge {
    position: absolute;
    top: 9px;
    right: 9px;
    z-index: 2;

    display: inline-flex;
    align-items: center;
    justify-content: center;

    min-height: 27px;
    padding: 0 9px;

    border: 1px solid var(--color-white);
    border-radius: 999px;

    background: var(--color-danger);
    color: var(--color-white);

    font-size: 0.78rem;
    font-weight: 900;
    line-height: 1;
    box-shadow: 0 2px 8px color-mix(in srgb, var(--color-text) 22%, transparent);
  }

  .product-header::after {
    content: "";

    position: absolute;
    inset: 35% 0 0;

    z-index: 0;

    pointer-events: none;

    background: linear-gradient(
      180deg,
      transparent 0%,
      var(--modal-overlay) 100%
    );
  }

  .product-image {
    display: block;

    width: 100%;
    height: 100%;

    object-fit: cover;

    background: var(--color-surface-hover);

    transition: transform 250ms ease;
  }

  &:hover .product-image {
    transform: scale(1.045);
  }

  .product-title,
  .product-header h4 {
    position: absolute;

    z-index: 1;

    right: 10px;
    bottom: 10px;
    left: 10px;

    margin: 0;

    color: var(--color-white);

    font-size: clamp(0.85rem, 1vw, 1rem);
    font-weight: 850;

    line-height: 1.25;

    text-align: center;

    text-shadow: 0 2px 5px var(--shadow-md);

    overflow-wrap: anywhere;
  }

  .unavailable-ingredients {
    position: absolute;

    z-index: 3;

    top: 15px;
    left: 15px;

    display: inline-flex;
    align-items: center;
    gap: 6px;

    max-width: calc(100% - 30px);

    padding: 6px 10px;

    border: 1px solid var(--color-border-strong);
    border-radius: 999px;

    background: var(--color-danger);
    color: var(--color-white);

    box-shadow: var(--shadow-sm);

    font-size: 0.7rem;
    font-weight: 800;

    overflow-wrap: anywhere;

    span {
      display: grid;
      place-items: center;

      flex: 0 0 15px;

      width: 15px;
      height: 15px;

      border-radius: 50%;

      background: var(--color-surface-muted);

      font-size: 0.65rem;
    }
  }

  .product-info {
    display: flex;
    flex: 1 1 auto;

    flex-direction: column;
    align-items: center;
    justify-content: center;

    gap: 9px;

    min-width: 0;

    padding: 13px 5px 12px;

    text-align: center;
  }

  .product-stock {
    display: inline-flex;
    align-items: center;
    justify-content: center;

    gap: 7px;

    color: var(--color-text-light);

    font-size: 0.76rem;
    font-weight: 650;
  }

  .stock-indicator {
    flex: 0 0 8px;

    width: 8px;
    height: 8px;

    border-radius: 50%;

    background: var(--color-accent);
  }

  .product-name {
    display: grid;

    width: 100%;

    gap: 5px;
  }

  .product-name h4 {
    margin: 0;

    color: var(--color-text);

    font-size: 0.95rem;
    font-weight: 850;

    line-height: 1.3;

    overflow-wrap: anywhere;
  }

  .product-name small {
    color: var(--color-text-light);

    font-size: 0.76rem;
    line-height: 1.45;
  }

  .product-price-group {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1px;
  }

  .product-original-price {
    color: var(--color-text-light);
    font-size: 0.78rem;
    font-weight: 650;
    text-decoration: line-through;
    text-decoration-thickness: 1.5px;
  }

  .product-price {
    color: var(--color-primary);
    font-size: clamp(1.2rem, 1.4vw, 1.45rem);
    font-weight: 900;
    letter-spacing: -0.035em;
  }

  > button.product-action {
    display: flex;
    align-items: center;
    justify-content: center;

    width: 100%;
    min-height: 44px;

    flex: 0 0 auto;

    margin-top: auto;
    padding: 10px 13px;

    border: 1px solid var(--color-accent);
    border-radius: 11px;

    background: var(--color-accent);
    color: var(--color-white);

    font-size: 0.85rem;
    font-weight: 850;

    cursor: pointer;

    transition:
      background 180ms ease,
      border-color 180ms ease,
      transform 180ms ease,
      box-shadow 180ms ease;

    &:hover:not(:disabled) {
      border-color: var(--color-primary-hover);

      background: var(--color-primary-hover);

      transform: translateY(-1px);

      box-shadow: var(--shadow-sm);
    }

    &:active:not(:disabled) {
      transform: scale(0.98);
    }

    &:disabled {
      cursor: not-allowed;
      opacity: 0.4;
    }

    &:focus-visible {
      outline: 3px solid var(--color-primary-soft);
      outline-offset: 3px;
    }
  }

  ${ProductQuantityControls} {
    margin-top: auto;
  }

  .garnish-order-line {
    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 8px;

    width: 100%;
    min-width: 0;

    margin-top: 8px;
    padding-top: 9px;

    border-top: 1px solid var(--color-border);

    color: var(--color-text-secondary);

    font-size: 0.76rem;

    > span {
      min-width: 0;
      overflow-wrap: anywhere;
      font-weight: 700;
    }

    ${ProductQuantityControls} {
      width: auto;

      grid-template-columns: 32px minmax(20px, 1fr) 32px;

      gap: 5px;

      min-height: 36px;

      padding: 2px 4px;

      flex: 0 0 auto;

      > button {
        width: 30px;
        height: 30px;
        min-height: 30px;

        border-radius: 8px;

        font-size: 1.1rem;
      }
    }
  }

  @media (max-width: 650px) {
    min-height: 285px;
    padding: 9px;

    .product-info {
      padding: 10px 4px;
      gap: 7px;
    }

    .product-price {
      font-size: 1.15rem;
    }
  }

  @media (max-width: 480px) {
    min-height: 0;
    height: auto;

    .product-header {
      aspect-ratio: 16 / 8.5;
    }
  }

  min-height: 0;
  height: auto;
  padding: 9px;
  border-radius: 16px;
  background: var(--color-background);
  gap: 0;
  .product-header {
    aspect-ratio: 16 / 10;
    border-radius: 12px;
  }
  .product-name {
    display: block;
    padding: 9px 4px 2px;
    text-align: left;
  }
  .product-name h4 {
    margin: 0;
    color: var(--color-text);
    font-size: 0.92rem;
    font-weight: 850;
    line-height: 1.25;
  }
  .product-info {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 7px 4px 10px;
    text-align: left;
  }
  .product-stock {
    order: 2;
    padding: 4px 8px;
    border-radius: 999px;
    background: var(--color-success-soft);
    color: var(--color-success);
    font-size: 0.68rem;
    font-weight: 800;
  }
  .product-price-group {
    align-items: flex-start;
  }
  .product-price {
    font-size: 1.12rem;
  }
  > button.product-action {
    min-height: 39px;
    margin-top: 4px;
    border-color: var(--color-primary);
    border-radius: 10px;
    background: var(--color-primary);
  }
  ${ProductQuantityControls} {
    min-height: 38px;
    grid-template-columns: 32px minmax(24px, 1fr) 32px;
    gap: 5px;
    margin-top: 4px;
  }
  ${ProductQuantityControls} > button {
    width: 30px;
    height: 30px;
    min-height: 30px;
    border-color: var(--color-border);
    border-radius: 9px;
    background: var(--color-surface-muted);
    color: var(--color-primary);
  }
  ${ProductQuantityControls} strong {
    font-size: 0.86rem;
  }
  @media (max-width: 560px) {
    .product-info {
      align-items: flex-start;
      flex-direction: column;
    }
  }

  border: 1px solid var(--color-border);
  border-radius: 17px;
  background: var(--color-surface);
  box-shadow: 0 5px 16px
    color-mix(in srgb, var(--color-primary) 7%, transparent);
  padding: 9px;
  gap: 8px;

  .product-header {
    height: clamp(132px, 10vw, 164px);
    aspect-ratio: auto;
    border-radius: 13px;
    overflow: hidden;
  }
  .product-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .product-name h4 {
    margin: 0;
    color: var(--color-text);
    font-size: 0.94rem;
    line-height: 1.25;
    font-weight: 850;
    text-align: left;
  }
  .product-info {
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    padding: 4px 2px 2px;
    text-align: left;
  }
  .product-price {
    font-size: 1.12rem;
    font-weight: 900;
    color: var(--color-primary);
  }
  .product-stock {
    padding: 5px 9px;
    border-radius: 999px;
    background: var(--color-success-soft);
    color: var(--color-success);
    font-weight: 800;
  }
  .product-action {
    min-height: 42px;
    border-radius: 11px;
    background: var(--color-primary);
    color: var(--color-white);
    font-weight: 850;
  }
  .product-action:hover:not(:disabled) {
    background: var(--color-primary-hover);
  }
  @media (max-width: 700px) {
    .product-header {
      height: 150px;
    }
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;

  z-index: 1500;

  inset: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  overflow-y: auto;

  padding: 20px;

  background: var(--modal-overlay);

  backdrop-filter: blur(7px);
`;

export const PromotionModal = styled.div`
  display: grid;
  gap: 16px;
  width: min(100%, 560px);
  max-height: min(86dvh, 760px);
  overflow-y: auto;
  padding: clamp(20px, 3vw, 28px);
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: var(--color-surface);
  box-shadow: var(--shadow-lg);

  .promotion-modal-heading {
    display: grid;
    gap: 7px;
  }
  .promotion-modal-eyebrow {
    color: var(--color-accent);
    font-size: 0.68rem;
    font-weight: 900;
    letter-spacing: 0.12em;
  }
  h3 {
    margin: 0;
    color: var(--color-primary);
    font-size: 1.35rem;
    font-weight: 900;
  }
  p {
    margin: 0;
    color: var(--color-text-secondary);
    font-size: 0.9rem;
    line-height: 1.5;
  }
  .promotion-modal-groups {
    display: grid;
    gap: 10px;
  }
  .promotion-modal-group {
    display: grid;
    gap: 10px;
    padding: 12px;
    border: 1px solid var(--color-border);
    border-radius: 12px;
    background: var(--color-background);
  }
  .promotion-modal-group-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
  }
  .promotion-modal-group-heading > span {
    display: grid;
    gap: 4px;
  }
  .promotion-modal-group small {
    color: var(--color-text-secondary);
    font-size: 0.65rem;
    font-weight: 900;
    letter-spacing: 0.07em;
  }
  .promotion-modal-group strong {
    color: var(--color-primary);
    font-size: 0.9rem;
  }
  .promotion-modal-group-heading b {
    padding: 5px 9px;
    border-radius: 999px;
    background: var(--color-surface-muted);
    color: var(--color-text-secondary);
    font-size: 0.72rem;
    white-space: nowrap;
  }
  .promotion-modal-group-heading b.is-complete {
    background: var(--color-primary-soft);
    color: var(--color-primary);
  }
  .promotion-option-list {
    display: grid;
    gap: 6px;
  }
  .promotion-option-row {
    display: grid;
    grid-template-columns: 18px minmax(0, 1fr) 64px;
    align-items: center;
    gap: 9px;
    min-height: 40px;
    padding: 6px 9px;
    border: 1px solid var(--color-border);
    border-radius: 9px;
    background: var(--color-surface);
    color: var(--color-text);
    font-size: 0.82rem;
  }
  .promotion-option-row input[type="checkbox"] {
    width: 16px;
    height: 16px;
    accent-color: var(--color-primary);
  }
  .promotion-option-quantity {
    width: 100%;
    min-height: 30px;
    padding: 0 6px;
    border: 1px solid var(--color-border);
    border-radius: 7px;
    background: var(--color-surface-muted);
    color: var(--color-primary);
    font-weight: 800;
    text-align: center;
  }
  .promotion-option-quantity:disabled {
    opacity: 0.35;
  }
  .promotion-group-hint {
    color: var(--color-text-secondary);
    font-size: 0.72rem;
  }

  .promotion-modal-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 13px 15px;
    border-radius: 12px;
    background: var(--color-primary-soft);
    color: var(--color-text-secondary);
  }
  .promotion-modal-total strong {
    color: var(--color-primary);
    font-size: 1.2rem;
  }
  .promotion-modal-actions {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }
  button {
    min-height: 44px;
    padding: 10px 16px;
    border: 1px solid var(--color-primary);
    border-radius: 10px;
    background: var(--color-primary);
    color: var(--color-white);
    font-weight: 850;
    cursor: pointer;
  }
  button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
  button.cancel-button {
    border-color: var(--color-border);
    background: var(--color-surface);
    color: var(--color-text-secondary);
  }
  @media (max-width: 520px) {
    .promotion-modal-group-heading {
      align-items: flex-start;
      flex-direction: column;
    }
    .promotion-modal-actions {
      flex-direction: column-reverse;
    }
  }
`;

export const GarnishModal = styled.div`
  width: min(100%, 490px);

  padding: clamp(20px, 4vw, 28px);

  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);

  background: var(--color-surface);

  box-shadow: var(--shadow-lg);

  .garnish-modal-top {
    display: flex;
    align-items: flex-start;

    gap: 13px;

    margin-bottom: 22px;
  }

  .garnish-modal-icon {
    display: grid;
    place-items: center;

    flex: 0 0 46px;

    width: 46px;
    height: 46px;

    border-radius: 14px;

    background: var(--color-primary-soft);
    color: var(--color-primary);

    font-size: 1.4rem;
  }

  .garnish-modal-heading h3 {
    margin: 0 0 5px;

    color: var(--color-text);

    font-size: 1.15rem;
    font-weight: 850;
  }

  .garnish-modal-subtitle {
    display: grid;
    gap: 4px;

    margin: 0;

    color: var(--color-text-light);

    font-size: 0.86rem;
    line-height: 1.5;
  }

  .garnish-product-name {
    color: var(--color-primary);
    font-weight: 850;
  }

  .garnish-field-label {
    display: block;

    margin-bottom: 8px;

    color: var(--color-text-secondary);

    font-size: 0.84rem;
    font-weight: 800;
  }

  .garnish-select-wrap {
    position: relative;
  }

  .garnish-select {
    width: 100%;
    min-height: 46px;

    box-sizing: border-box;

    padding: 10px 13px;

    border: 1px solid var(--color-border-strong) !important;
    border-radius: var(--radius-sm) !important;

    background: var(--color-surface) !important;
    color: var(--color-text);

    font-size: 0.9rem;

    cursor: pointer;

    &:focus {
      outline: none;

      border-color: var(--color-accent) !important;

      box-shadow: 0 0 0 3px var(--color-primary-soft);
    }
  }

  .garnish-modal-actions {
    display: flex;
    justify-content: flex-end;

    flex-wrap: wrap;

    gap: 9px;

    margin-top: 23px;
  }

  .garnish-modal-actions button {
    min-height: 43px;

    padding: 9px 16px;

    border: 1px solid var(--color-primary);
    border-radius: var(--radius-sm);

    background: var(--color-primary);
    color: var(--color-white);

    font-size: 0.85rem;
    font-weight: 850;

    cursor: pointer;

    transition: background 180ms ease;

    &:hover:not(:disabled) {
      background: var(--color-primary-hover);
    }
  }

  .garnish-modal-actions .garnish-cancel-button {
    border-color: var(--color-border);

    background: var(--color-surface);
    color: var(--color-text-secondary);

    &:hover {
      background: var(--color-surface-hover);
    }
  }

  .garnish-modal-actions button:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  @media (max-width: 460px) {
    .garnish-modal-actions {
      flex-direction: column-reverse;
    }

    .garnish-modal-actions button {
      width: 100%;
    }
  }
`;

export const ProductTypeTabs = styled.nav`
  display: grid;

  grid-template-columns: repeat(2, minmax(0, 1fr));

  gap: 0;

  min-height: 53px;

  flex: 0 0 auto;

  overflow: hidden;

  border: 1px solid var(--color-border);
  border-radius: 13px;

  background: var(--color-surface-hover);
`;

export const ProductTypeTab = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;

  gap: 10px;

  min-width: 0;

  padding: 10px 12px;

  border: 1px solid
    ${({ $active }) => ($active ? "var(--color-primary)" : "transparent")};

  border-radius: 11px;

  background: ${({ $active }) =>
    $active ? "var(--color-primary)" : "transparent"};

  color: ${({ $active }) =>
    $active ? "var(--color-white)" : "var(--color-primary)"};

  font-size: 1rem;
  font-weight: 900;

  transition: var(--transition-normal);

  cursor: pointer;

  span {
    font-size: 1.25rem;
    line-height: 1;
  }

  &:hover {
    background: ${({ $active }) =>
      $active ? "var(--color-primary-hover)" : "var(--color-primary-soft)"};
  }
`;

export const PromotionCategoryCollage = styled.div<{ $count: number }>`
  display: grid;
  grid-template-columns: ${({ $count }) =>
    $count === 1
      ? "minmax(0, 1fr)"
      : $count === 2
        ? "repeat(2, minmax(0, 1fr))"
        : $count === 3
          ? "repeat(3, minmax(0, 1fr))"
          : $count <= 4
            ? "repeat(2, minmax(0, 1fr))"
            : "repeat(3, minmax(0, 1fr))"};
  grid-template-rows: ${({ $count }) =>
    $count <= 3 ? "minmax(0, 1fr)" : "repeat(2, minmax(0, 1fr))"};
  gap: 3px;
  width: 100%;
  height: 142px;
  overflow: hidden;
  border-radius: 11px;
  background: var(--color-surface-muted);
  img {
    display: block;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    object-fit: cover;
  }
  img:only-child {
    grid-column: 1 / -1;
    grid-row: 1 / -1;
  }
  @media (max-width: 480px) {
    height: 155px;
  }
`;

export const ProductModeTabs = styled.nav`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px;
  width: 100%;
  padding: 5px;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-surface-muted);
`;
export const ProductModeTab = styled.button<{ $active: boolean }>`
  min-height: 43px;
  border: 1px solid
    ${({ $active }) => ($active ? "var(--color-primary)" : "transparent")};
  border-radius: 10px;
  background: ${({ $active }) =>
    $active ? "var(--color-primary)" : "transparent"};
  color: ${({ $active }) =>
    $active ? "var(--color-white)" : "var(--color-text-secondary)"};
  font-size: 0.9rem;
  font-weight: 850;
  cursor: pointer;
`;
export const CategoryChips = styled.div`
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  min-width: 0;
  overflow-x: auto;
  padding: 2px 1px 7px;
  scrollbar-width: thin;
`;
export const CategoryChip = styled.button<{ $active: boolean }>`
  flex: 0 0 auto;
  min-height: 40px;
  padding: 0 15px;
  border: 1px solid
    ${({ $active }) =>
      $active ? "var(--color-primary)" : "var(--color-border)"};
  border-radius: 12px;
  background: ${({ $active }) =>
    $active ? "var(--color-primary)" : "var(--color-surface-muted)"};
  color: ${({ $active }) =>
    $active ? "var(--color-white)" : "var(--color-text)"};
  font-size: 0.78rem;
  font-weight: 800;
  cursor: pointer;
  white-space: nowrap;
`;

/* Catálogo de comandas: tarjetas amplias y orientadas a fotografía */
