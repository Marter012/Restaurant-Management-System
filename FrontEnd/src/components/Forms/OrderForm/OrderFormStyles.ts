import styled from "styled-components";
import { InputStyles } from "../../Utils/GlobalStyles.ts";

export const DetailsModal = styled.div`
  width: min(100%, 520px);
  max-height: calc(100dvh - 40px);
  overflow-y: auto;
  padding: 22px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  background: var(--color-background);
  box-shadow: 0 16px 40px color-mix(in srgb, var(--color-text) 12%, color-mix(in srgb, var(--color-surface) 0%, var(--color-surface) 0%));
`;

export const DetailsModalHeader = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
  > div {
    display: grid;
    gap: 5px;
  }
  span {
    color: var(--color-primary-hover);
    font-size: 0.66rem;
    font-weight: 900;
    letter-spacing: 0.13em;
  }
  h3 {
    margin: 0;
    color: var(--color-text);
    font-size: 1.35rem;
  }
  button {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border: 1px solid var(--color-border);
    border-radius: 50%;
    background: var(--color-surface);
    color: var(--color-primary);
    font-size: 1.3rem;
  }
`;

export const DetailsPanel = styled.div`
  display: grid;
  gap: 12px;
  ${InputStyles}
`;

export const AddExtraButton = styled.button`
  min-height: 39px;
  padding: 8px 13px;
  border: 1px solid var(--color-accent);
  border-radius: var(--radius-sm);
  background: var(--color-accent);
  color: var(--color-white);
  font-size: 0.8rem;
  font-weight: 850;
  &:hover {
    background: var(--color-primary-hover);
  }
`;

export const ExtraItemsList = styled.div`
  display: grid;
  gap: 7px;
`;

export const ExtraItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 11px;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  background: var(--color-surface-muted);
  color: var(--color-text);
  font-size: 0.8rem;
  strong {
    color: var(--color-primary);
  }
`;

export const SmallTextDiscountHint = styled.small`
  color: var(--color-text-light);
  font-size: 0.72rem;
  line-height: 1.45;
`;

export const IngredientModalOverlay = styled.div`
  position: fixed;
  z-index: 1700;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-y: auto;
  padding: 18px;
  background: var(rgb(from var(--color-text) r g b / 0.55));
  backdrop-filter: blur(7px);
`;

export const IngredientModal = styled.div`
  width: min(100%, 540px);
  max-height: calc(100dvh - 36px);
  overflow-y: auto;
  padding: clamp(18px, 3vw, 26px);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  background: var(--color-background);
  box-shadow: 0 16px 40px color-mix(in srgb, var(--color-text) 12%, color-mix(in srgb, var(--color-surface) 0%, var(--color-surface) 0%));
`;

export const IngredientModalActions = styled.footer`
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 19px;
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
  button {
    min-height: 40px;
    padding: 9px 13px;
    border: 1px solid var(--color-primary);
    border-radius: var(--radius-sm);
    background: var(--color-primary);
    color: var(--color-white);
    font-size: 0.78rem;
    font-weight: 850;
  }
  @media (max-width: 460px) {
    flex-direction: column-reverse;
    button {
      width: 100%;
    }
  }
`;

export const IngredientCancel = styled.button`
  && {
    border-color: var(--color-border);
    background: var(--color-surface);
    color: var(--color-text-secondary);
  }
`;

export const OrderSection = styled.section`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 10px;
  width: 100%;
  min-width: 0;
  padding: 10px;
  box-sizing: border-box;
  background: transparent;
  color: var(--color-text);
  overflow: visible;

  > * {
    min-width: 0;
    max-width: 100%;
    box-sizing: border-box;
  }

  @media (max-width: 560px) {
    gap: 9px;
    padding: 8px;
  }

  &.order-edit-mode {
    display: grid;
    grid-template-columns: minmax(0, 1.55fr) minmax(310px, 0.9fr);
    grid-template-rows: auto auto auto;
    align-items: start;
    gap: 14px;
    padding: 14px;
    background: var(--color-background);

    > header {
      grid-column: 1;
      grid-row: 1;
      align-self: stretch;
    }

    > section:nth-of-type(1) {
      grid-column: 1;
      grid-row: 2;
      align-self: stretch;
    }

    > nav {
      grid-column: 1;
      grid-row: 3;
      align-self: stretch;
    }

    > section:nth-of-type(2) {
      grid-column: 2;
      grid-row: 2 / span 2;
      align-self: stretch;
    }

    > footer {
      grid-column: 2;
      grid-row: 1;
      align-self: stretch;
    }

    > header .order-heading {
      align-items: center;
      margin: 0 0 12px;
      padding: 0 0 11px;
      border-radius: 0;
      border-bottom: 1px solid var(--color-border);
      background: transparent;
    }

    > header .order-heading h3 {
      color: var(--color-primary);
      font-size: 0.98rem;
      font-weight: 850;
    }

    > header .order-heading-meta {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 7px;
      min-width: 0;
    }

    > header .order-number-pill {
      padding: 6px 9px;
      border: 1px solid var(--color-border);
      border-radius: 999px;
      background: var(--color-surface-muted);
      color: var(--color-primary);
      font-size: 0.7rem;
      font-weight: 850;
      white-space: nowrap;
    }

    > header .order-status-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
    }

    > header .order-status-pills > span {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 27px;
      padding: 4px 9px;
      border: 1px solid var(--color-border);
      border-radius: 999px;
      background: var(--color-surface);
      color: var(--color-text-secondary);
      font-size: 0.68rem;
      font-weight: 800;
      white-space: nowrap;
    }

    > header .order-status-pills > span.status-active,
    > header .order-status-pills > span.payment-paid {
      border-color: color-mix(in srgb, var(--color-success) 45%, var(--color-border));
      background: var(--color-success-soft);
      color: var(--color-success);
    }

    > header .order-status-pills > span.status-inactive,
    > header .order-status-pills > span.payment-cancelled {
      border-color: color-mix(in srgb, var(--color-danger) 40%, var(--color-border));
      background: var(--color-danger-soft);
      color: var(--color-danger);
    }

    > header .order-status-pills > span.payment-partially_paid {
      border-color: var(--color-accent);
      background: var(--color-primary-soft);
      color: var(--color-primary);
    }

    > header .order-status-pills i {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: currentColor;
    }

    > header .customer-field {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 6px 12px;
      align-items: center;
    }

    > header .customer-field label:nth-of-type(1) { grid-column: 1; grid-row: 1; }
    > header .customer-field input:nth-of-type(1) { grid-column: 1; grid-row: 2; }
    > header .customer-field label:nth-of-type(2) { grid-column: 2; grid-row: 1; }
    > header .customer-field input:nth-of-type(2) { grid-column: 2; grid-row: 2; }

    > header > div:last-child {
      margin-top: 10px;
    }

    > header > div:last-child label {
      font-size: 0.74rem;
      font-weight: 800;
    }

    > header textarea {
      min-height: 58px;
      max-height: 110px;
      resize: vertical;
    }

    > section:nth-of-type(1),
    > section:nth-of-type(2),
    > footer {
      min-width: 0;
      border: 1px solid var(--color-border);
      border-radius: 13px;
      background: var(--color-surface);
      box-shadow: 0 3px 12px color-mix(in srgb, var(--color-primary) 5%, transparent);
    }

    > section:nth-of-type(1),
    > section:nth-of-type(2) {
      padding: 13px;
    }

    > section:nth-of-type(1) {
      background: var(--color-surface);
    }

    > section:nth-of-type(1) article {
      gap: 11px;
      padding: 10px;
      border-color: var(--color-border);
      border-radius: 10px;
      background: var(--color-surface);
    }

    > section:nth-of-type(1) article .order-item-image {
      flex-basis: 54px;
      width: 54px;
      height: 54px;
      border-radius: 9px;
    }

    > section:nth-of-type(1) article > div:first-of-type {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: 4px 10px;
    }

    > section:nth-of-type(1) article h4 {
      grid-column: 1;
      font-size: 0.84rem;
    }

    > section:nth-of-type(1) article small {
      grid-column: 1 / -1;
      font-size: 0.72rem;
    }

    > section:nth-of-type(1) article > div:first-of-type > span {
      grid-column: 2;
      grid-row: 1;
      margin: 0;
      white-space: nowrap;
      font-size: 0.82rem;
    }

    > section:nth-of-type(2) {
      background: color-mix(in srgb, var(--color-primary-soft) 35%, var(--color-surface));
    }

    > nav {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
      padding: 12px;
      border: 1px solid var(--color-border);
      border-radius: 13px;
      background: var(--color-surface);
    }

    > nav::before {
      content: "Configuración de la comanda";
      grid-column: 1 / -1;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--color-border);
      color: var(--color-primary);
      font-size: 0.88rem;
      font-weight: 850;
    }

    > nav > div {
      background: var(--color-surface-muted);
    }

    > nav > div > button:not(.button-delete) {
      min-height: 58px;
      padding: 9px;
    }

    > nav > div > button:disabled {
      cursor: not-allowed;
      opacity: 0.72;
    }

    > footer {
      padding: 13px;
      align-self: start;
    }

    > footer::before {
      content: "Resumen económico";
      display: block;
      margin-bottom: 10px;
      padding-bottom: 9px;
      border-bottom: 1px solid var(--color-border);
      color: var(--color-primary);
      font-size: 0.9rem;
      font-weight: 850;
    }

    > footer ${''} {
      min-width: 0;
    }

    > footer ${''} > * {
      min-width: 0;
    }

    > footer > div > div {
      min-height: 40px;
    }

    > footer > div > div:last-child {
      margin-top: 4px;
      padding: 12px;
      border: 1px solid color-mix(in srgb, var(--color-success) 25%, var(--color-border));
      border-radius: 10px;
      background: var(--color-success-soft);
    }

    > footer > div > div:last-child strong {
      color: var(--color-primary);
      font-size: 1.05rem;
    }

    @media (max-width: 900px) {
      display: flex;
      flex-direction: column;
      align-items: stretch;

      > header, > section, > nav, > footer { width: 100%; }
      > footer { order: 5; }
      > section:nth-of-type(2) { order: 4; }
    }

    @media (max-width: 560px) {
      padding: 8px;
      gap: 9px;

      > header .order-heading {
        align-items: flex-start;
        flex-direction: column;
      }

      > header .order-heading-meta {
        justify-content: flex-start;
      }

      > header .customer-field {
        grid-template-columns: minmax(0, 1fr);
      }

      > header .customer-field label:nth-of-type(1),
      > header .customer-field input:nth-of-type(1),
      > header .customer-field label:nth-of-type(2),
      > header .customer-field input:nth-of-type(2) {
        grid-column: 1;
        grid-row: auto;
      }

      > nav { grid-template-columns: 1fr; }
      > nav > div > button:not(.button-delete) {
        min-height: 48px;
        flex-direction: row;
        justify-content: flex-start;
        text-align: left;
      }
    }
  }

`;

export const OrderHeader = styled.header`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 9px;
  flex: 0 0 auto;
  width: 100%;
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-surface);
  overflow: hidden;

  .order-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin: -12px -12px 2px;
    padding: 12px 13px;
    border-radius: 13px 13px 0 0;
    background: var(--color-primary);
  }

  .order-heading h3 {
    margin: 0;
    color: var(--color-white);
    font-size: 1.12rem;
    font-weight: 900;
    letter-spacing: -0.03em;
  }

  .order-heading > span {
    flex: 0 0 auto;
    padding: 6px 10px;
    border-radius: 999px;
    background: var(--color-primary-soft);
    color: var(--color-primary);
    font-size: 0.7rem;
    font-weight: 850;
    white-space: nowrap;
  }

  .customer-field {
    display: flex;
    flex: 0 0 auto;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
  }

  .customer-field label, > div:last-child label {
    color: var(--color-text);
    font-size: 0.72rem;
    font-weight: 800;
  }

  input { min-height: 38px; padding: 7px 10px; font-size: 0.78rem; }
  > div:last-child { flex: 0 0 auto; gap: 5px; }
  textarea { min-height: 54px; max-height: 76px; resize: vertical; padding: 8px 10px; font-size: 0.76rem; }

  @media (max-width: 560px) {
    padding: 10px;
    .order-heading { margin: -10px -10px 2px; }
  }
`;

export const CustomerInput = styled.input`
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 39px;
  box-sizing: border-box;
  padding: 9px 12px;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  outline: none;
  background: var(--color-white);
  color: var(--color-text);
  font: inherit;
  font-size: 0.85rem;

  &::placeholder {
    color: var(--color-text-secondary);
  }
  &:focus {
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-primary-soft);
  }
`;

export const ObservationField = styled.div`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 7px;
  min-width: 0;

  label {
    color: var(--color-text);
    font-size: 0.8rem;
    font-weight: 800;
  }

  @media (max-width: 560px) {
    flex-basis: 100%;
  }
`;

export const ObservationTextarea = styled.textarea`
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 64px;
  box-sizing: border-box;
  padding: 10px 12px;
  resize: vertical;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  outline: none;
  background: var(--color-white);
  color: var(--color-text);
  font: inherit;
  font-size: 0.85rem;
  line-height: 1.45;

  &::placeholder {
    color: var(--color-text-secondary);
  }
  &:focus {
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-primary-soft);
  }
`;

export const OrderSummaryColumn = styled.section`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 9px;
  min-width: 0;
  padding: 10px;
  border: 1px solid color-mix(in srgb, var(--color-primary) 34%, var(--color-border));
  border-radius: 13px;
  background: var(--color-primary-soft);

  > * { min-width: 0; }
`;

export const OrderOptionsColumn = styled.section`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 10px;
  border: 1px solid color-mix(in srgb, var(--color-primary) 34%, var(--color-border));
  border-radius: 13px;
  background: var(--color-primary-soft);

  > * { min-width: 0; }
`;

export const OrderItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
  padding: 7px;
  box-sizing: border-box;
  border: 1px solid color-mix(in srgb, var(--color-primary) 28%, var(--color-border));
  border-radius: 11px;
  background: color-mix(in srgb, var(--color-primary) 8%, var(--color-surface));
  overflow: visible;

  > p {
    margin: 0;
    padding: 22px 5px;
    color: var(--color-text-secondary);
    font-size: 0.86rem;
    text-align: center;
  }

  .order-extra-items {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 10px;
    padding: 11px;
    border: 1px solid var(--color-border);
    border-radius: 9px;
    background: var(--color-surface-muted);
  }

  .order-extra-items h4 {
    margin: 0;
    color: var(--color-primary);
    font-size: 0.8rem;
  }

  .order-extra-items > div {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    color: var(--color-text);
    font-size: 0.78rem;
  }


`;

export const OrderItem = styled.article`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  padding: 9px;
  border: 1px solid color-mix(in srgb, var(--color-primary) 24%, var(--color-border));
  border-radius: 9px;
  background: var(--color-surface);

  &.order-promotion-item {
    border-color: color-mix(in srgb, var(--color-accent) 42%, var(--color-border));
    background: color-mix(in srgb, var(--color-accent) 10%, var(--color-surface));
  }
  .promotion-lock-label { color: var(--color-primary-hover); font-weight: 850; }
  .remove-promotion-button { width: 30px; height: 30px; border: 1px solid var(--color-danger); border-radius: 8px; background: var(--color-danger-soft); color: var(--color-danger); font-size: 1.1rem; font-weight: 900; cursor: pointer; }

  .order-item-image {
    display: block;
    flex: 0 0 30px;
    width: 30px;
    height: 30px;
    border-radius: 9px;
    object-fit: cover;
    background: var(--color-surface-muted);
  }

  > div:first-of-type {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-width: 0;
  }

  h4 {
    margin: 0;
    color: var(--color-text);
    font-size: 0.86rem;
    font-weight: 850;
    overflow-wrap: anywhere;
  }

  small {
    display: block;
    color: var(--color-text-secondary);
    font-size: 0.7rem;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }

  > div:first-of-type > span {
    margin-top: 3px;
    color: var(--color-primary);
    font-size: 0.82rem;
    font-weight: 900;
  }

  @media (max-width: 480px) {
    align-items: flex-start;
    flex-wrap: wrap;
    gap: 8px;

    .order-item-image {
      flex-basis: 44px;
      width: 44px;
      height: 44px;
    }

    > div:first-of-type {
      flex-basis: calc(100% - 56px);
    }
    > :last-child {
      margin-left: auto;
    }
  }

  gap: 8px;
  padding: 8px 1px;
  .order-item-image { flex-basis: 42px; width: 42px; height: 42px; border-radius: 9px; }
  h4 { font-size: .78rem; }
  small { font-size: .66rem; }
  > div:first-of-type > span { font-size: .76rem; }

`;

export const QuantityControls = styled.div`
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: 7px;

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 32px;
    width: 32px;
    height: 32px;
    padding: 0;
    border: 1px solid var(--color-accent);
    border-radius: 9px;
    background: var(--color-accent);
    color: var(--color-white);
    font-size: 1rem;
    font-weight: 900;
    cursor: pointer;
    transition: var(--transition-normal);
  }

  button:hover:not(:disabled) {
    border-color: var(--color-primary);
    background: var(--color-primary);
  }

  button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  strong {
    flex: 0 0 20px;
    color: var(--color-primary);
    font-size: 0.85rem;
    font-weight: 900;
    text-align: center;
  }

  gap: 4px; button { flex-basis: 25px; width: 25px; height: 25px; border-radius: 7px; background: var(--color-surface-muted); color: var(--color-primary); border-color: var(--color-border); } strong { flex-basis: 16px; font-size: .76rem; }

`;

export const OrderData = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  min-width: 0;
`;

export const DataSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 11px;
  border: 1px solid color-mix(in srgb, var(--color-primary) 20%, var(--color-border));
  border-radius: 11px;
  background: var(--color-background);
  box-shadow: 0 2px 7px color-mix(in srgb, var(--color-primary) 5%, transparent);

  .payment-summary {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 10px;
    border-top: 1px solid var(--color-border);
  }

  .payment-summary > div {
    display: flex;
    flex: 1 1 120px;
    flex-direction: column;
    gap: 5px;
    min-width: 0;
    padding: 9px 10px;
    border: 1px solid var(--color-border);
    border-radius: 9px;
  }

  .payment-summary > div.is-success {
    border-color: var(--color-success);
    background: var(--color-success-soft);
  }

  .payment-summary > div.is-danger {
    border-color: var(--color-danger);
    background: var(--color-danger-soft);
  }

  .payment-summary span { font-size: 0.72rem; font-weight: 800; }
  .payment-summary strong { font-size: 0.96rem; font-weight: 900; }
  .payment-summary > div.is-success span,
  .payment-summary > div.is-success strong { color: var(--color-success); }
  .payment-summary > div.is-danger span,
  .payment-summary > div.is-danger strong { color: var(--color-danger); }

  @media (max-width: 560px) { padding: 9px; }
`;

export const DataSectionHeading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--color-border);

  strong {
    color: var(--color-text);
    font-size: 0.88rem;
    font-weight: 850;
  }
`;

export const SectionTitleSectionTitle = styled.h4`
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 0;
  padding-bottom: 11px;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text);
  font-size: 0.94rem;
  font-weight: 900;

  &::before {
    content: "";
    display: block;
    flex: 0 0 4px;
    height: 19px;
    border-radius: 5px;
    background: var(--color-accent);
  }
`;


export const Select = styled.select`
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 41px;
  box-sizing: border-box;
  padding: 8px 10px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  outline: none;
  background: var(--color-white);
  color: var(--color-text);
  font: inherit;
  font-size: 0.8rem;

  &:focus {
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-primary-soft);
  }
`;

export const PaymentStatusButtons = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(88px, 1fr));
  gap: 7px;
  width: 100%;

  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

export const PaymentStatusButton = styled.button<{
  $active: boolean;
  $status: "pending" | "partially_paid" | "paid" | "cancelled";
}>`
  min-width: 0;
  min-height: 43px;
  padding: 9px 5px;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  background: var(--color-surface-muted);
  color: var(--color-text-secondary);
  font-size: 0.76rem;
  font-weight: 850;
  cursor: pointer;
  transition: all 0.2s ease;

  ${({ $active, $status }) => {
    if (!$active) return "";

    if ($status === "paid") {
      return `
        border-color: var(--color-success);
        background: var(--color-success-soft);
        color: var(--color-success);
      `;
    }

    if ($status === "partially_paid") {
      return `
        border-color: var(--color-accent);
        background: var(--color-primary-soft);
        color: var(--color-primary);
      `;
    }

    if ($status === "cancelled") {
      return `
        border-color: var(--color-danger);
        background: var(--color-danger-soft);
        color: var(--color-danger);
      `;
    }

    return `
      border-color: var(--color-warning);
      background: var(--color-warning-soft);
      color: var(--color-warning);
    `;
  }}

  &:hover {
    border-color: var(--color-accent);
  }

  &:focus-visible {
    outline: 3px solid var(--color-primary-soft);
    outline-offset: 2px;
  }
`;

export const FieldsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  min-width: 0;

  > label {
    display: flex;
    flex: 1 1 145px;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
    color: var(--color-text-secondary);
    font-size: 0.75rem;
    font-weight: 800;
    position: relative;
  }

  label > span,
  label .errorMessage {
    color: var(--color-danger);
    font-size: 0.7rem;
    font-weight: 700;
  }

  gap: 7px; > label { flex-basis: 100%; gap: 5px; font-size: .68rem; }

`;

export const CombinedPayments = styled.div`
  display: flex;
  flex-direction: column;
  gap: 9px;
  padding-top: 11px;
  border-top: 1px solid var(--color-border);
`;

export const CombinedPaymentsHeading = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  color: var(--color-text-secondary);
  font-size: 0.8rem;
  font-weight: 850;

  button {
    min-height: 32px;
    padding: 6px 10px;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    background: var(--color-primary-soft);
    color: var(--color-primary);
    font-size: 0.72rem;
    font-weight: 850;
    cursor: pointer;
  }
`;

export const CombinedPaymentRow = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  background: var(--color-surface-muted);

  > select,
  > div {
    flex: 1 1 100px;
    min-width: 0;
  }

  input {
    display: block;
    width: 100%;
    min-width: 0;
    min-height: 36px;
    box-sizing: border-box;
    padding: 7px 9px;
    border: 1px solid var(--color-border);
    border-radius: 7px;
    background: var(--color-white);
    color: var(--color-text);
    font: inherit;
    font-size: 0.77rem;
  }

  button {
    flex: 0 0 auto;
    min-height: 34px;
    padding: 6px 9px;
    border: 1px solid var(--color-danger);
    border-radius: 8px;
    background: var(--color-danger-soft);
    color: var(--color-danger);
    font-size: 0.7rem;
    font-weight: 800;
    cursor: pointer;
  }
`;

export const DetailsNav = styled.nav`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: 10px;

                                             
  flex: 1 1 100%;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  order: 2;

  @media (max-width: 520px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 6px;
  }

  order: 0; flex: 0 0 auto; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 6px;

`;

export const OptionCard = styled.div`
  position: relative;
  display: flex;
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface-muted);
  transition:
    border-color var(--transition-normal),
    background var(--transition-normal);

  &.is-modified {
    border-color: var(--color-accent);
    background: var(--color-primary-soft);
  }

  > button:not(.button-delete) {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;
    width: 100%;
    min-width: 0;
    min-height: 62px;
    padding: 9px;
    border: 0;
    border-radius: inherit;
    background: rgb(from var(--color-surface) r g b / 0);
    color: var(--color-primary);
    font-weight: 850;
    text-align: left;
    cursor: pointer;
    position: relative;
  }

  .containerInfo {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }

  .containerInfo span {
    font-size: 0.8rem;
  }
  .containerInfo small {
    color: var(--color-text-light);
    font-size: 0.66rem;
    font-weight: 650;
    overflow-wrap: anywhere;
  }

  > button:not(.button-delete):hover {
    background: var(--color-primary-soft);
  }

  @media (max-width: 480px) {
    > button:not(.button-delete) {
      align-items: center;
      flex-direction: column;
      justify-content: center;
      gap: 4px;
      min-height: 66px;
      padding: 7px 4px;
      text-align: center;
    }
    .containerInfo span {
      font-size: 0.7rem;
    }
    .containerInfo small {
      font-size: 0.6rem;
    }
  }

  border-radius: 10px; > button:not(.button-delete) { min-height: 43px; padding: 6px; justify-content: center; } .containerInfo span { font-size: .7rem; } .containerInfo small { font-size: .58rem; }

`;

export const OptionClear = styled.button`
  position: absolute;
  z-index: 1;
  top: 4px;
  right: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--color-danger-soft);
  color: var(--color-danger);
  font-size: 0.95rem;
  cursor: pointer;
`;

export const SpanTextOptionStatus = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 27px;
  width: 27px;
  height: 27px;
  border-radius: 8px;
  color: var(--color-primary);
  font-size: 0.95rem;
  font-weight: 900;
  position: absolute;
  bottom: 0;
  right: 0;
  .is-modified & {
    background: var(--color-primary-soft);
    color: var(--color-accent);
  }
`;

export const OrderFooter = styled.footer`
  display: block;
  flex: 0 0 auto;
  width: 100%;
  min-width: 0;
`;

export const TotalSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 7px;
  width: 100%;
  min-width: 0;

  > * { min-width: 0; }
`;

export const DiscountRow = styled.div`
  position: relative;
  display: flex;
  flex: 1 1 100%;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-width: 0;
  padding: 11px 13px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface-muted);

  &.is-active {
    border-color: var(--color-success);
    background: var(--color-success-soft);
  }
  &.is-inactive {
    opacity: 0.78;
  }

  padding: 8px 10px; border-radius: 9px;

`;

export const DiscountInfo = styled.div`
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  min-width: 0;

  span {
    color: var(--color-text-secondary);
    font-size: 0.8rem;
    font-weight: 850;
  }
`;

export const DiscountAmount = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-left: auto;

  strong {
    color: var(--color-text-secondary);
    font-size: 0.95rem;
    font-weight: 900;
    white-space: nowrap;
  }

  .is-active & strong {
    color: var(--color-success);
  }
`;

export const SubtotalRow = styled.div`
  display: flex;
  flex: 1 1 180px;
  align-items: center;
  min-width: 0;
  padding: 12px 14px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface-muted);

  @media (max-width: 420px) {
    flex-basis: 100%;
  }

  flex: 0 0 auto;
  flex-basis: auto;
  padding: 8px 10px;
  border: 1px solid color-mix(in srgb, var(--color-primary) 14%, var(--color-border));
  border-radius: 9px;
  background: var(--color-surface);
`;

export const SubtotalInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  color: var(--color-text-secondary);
  font-size: 0.82rem;

  strong {
    color: var(--color-text);
    font-weight: 850;
  }
`;

export const SpanTextDiscount = styled.span`
  color: var(--color-success);
  font-size: 0.75rem;
  font-weight: 850;
  text-align: right;
`;

export const TotalRow = styled.div`
  display: flex;
  flex: 1 1 220px;
  align-items: center;
  min-width: 0;
  padding: 12px 15px;
  border: 1px solid var(--color-primary-soft);
  border-radius: 10px;
  background: linear-gradient(
    110deg,
    var(--color-primary-soft),
    var(--color-accent)
  );

  @media (max-width: 420px) {
    flex-basis: 100%;
  }

  flex: 0 0 auto;
  padding: 11px 12px;
  border-radius: 10px;
  background: var(--color-primary-soft);
`;

export const TotalInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-width: 0;
  color: var(--color-primary);

  strong:first-child {
    font-size: 1rem;
    font-weight: 900;
  }
  strong:last-child {
    font-size: clamp(1.15rem, 2vw, 1.5rem);
    font-weight: 950;
    white-space: nowrap;
  }
`;

export const PromotionsToggle = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 30px;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid var(--color-border-strong);
  border-radius: 8px;
  background: var(--color-surface);
  color: var(--color-primary);
  font-size: 1rem;
  cursor: pointer;
  transition: transform var(--transition-normal);

  &[aria-expanded="true"] {
    transform: rotate(180deg);
  }
`;

export const PromotionsDetails = styled.div`
  position: absolute;
  z-index: 20;
  top: calc(100% + 6px);
  right: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(350px, calc(100vw - 36px));
  max-height: 240px;
  overflow-y: auto;
  box-sizing: border-box;
  padding: 13px;
  border: 1px solid var(--color-border-strong);
  border-radius: 11px;
  background: var(--color-surface);
  box-shadow: 0 16px 40px color-mix(in srgb, var(--color-text) 12%, color-mix(in srgb, var(--color-surface) 0%, var(--color-surface) 0%));

  > h4 {
    margin: 0;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--color-border);
    color: var(--color-text);
    font-size: 0.83rem;
  }
`;

export const PromotionRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  color: var(--color-text-secondary);
  font-size: 0.75rem;

  strong {
    color: var(--color-primary);
    white-space: nowrap;
  }
`;

export const Error = styled.p<{ $paid?: boolean }>`
  margin: 0;
  padding: 8px 10px;
  border: 1px solid
    ${({ $paid }) => ($paid ? "var(--color-success)" : "var(--color-danger)")};
  border-radius: 8px;
  background: ${({ $paid }) =>
    $paid ? "var(--color-success-soft)" : "var(--color-danger-soft)"};
  color: ${({ $paid }) =>
    $paid ? "var(--color-success)" : "var(--color-danger)"};
  font-size: 0.75rem;
  font-weight: 750;
`;

export const IngredientEditButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  align-self: flex-start;
  min-height: 30px;
  margin-top: 5px;
  padding: 5px 9px;
  border: 1px solid var(--color-border-strong);
  border-radius: 7px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 0.7rem;
  font-weight: 850;
  cursor: pointer;
`;

export const IngredientSummary = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 5px;
  color: var(--color-text-light);
  font-size: 0.72rem;
  line-height: 1.45;
`;

export const SmallTextAddedIngredients = styled.small`
  color: var(--color-success);
  font-weight: 750;
`;

export const SmallTextRemovedIngredients = styled.small`
  color: var(--color-danger);
  font-weight: 750;
`;

export const IngredientModalHeading = styled.header`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 14px;

  h3 {
    margin: 0;
    color: var(--color-text);
    font-size: 1.2rem;
  }
  p {
    margin: 0;
    color: var(--color-text-light);
    font-size: 0.82rem;
    line-height: 1.45;
  }
`;

export const SpanTextIngredientModalEyebrow = styled.span`
  display: inline-flex;
  align-self: flex-start;
  color: var(--color-primary-hover);
  font-size: 0.65rem;
  font-weight: 900;
  letter-spacing: 0.13em;
`;

export const IngredientOptionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;

  .ingredient-option {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 10px 11px;
    border: 1px solid var(--color-border);
    border-radius: 9px;
    background: var(--color-surface-muted);
    cursor: pointer;
  }

  .ingredient-option span {
    flex: 1 1 auto;
    min-width: 0;
    color: var(--color-text);
    font-size: 0.8rem;
    font-weight: 750;
    overflow-wrap: anywhere;
  }

  .ingredient-option small {
    flex: 0 0 auto;
    color: var(--color-success);
    font-size: 0.68rem;
    font-weight: 850;
  }

  .ingredient-option input {
    flex: 0 0 17px;
    width: 17px;
    height: 17px;
    margin: 0;
    accent-color: var(--color-primary);
  }

  .ingredient-option.is-removed {
    border-color: var(--color-danger);
    background: var(--color-danger-soft);
  }
  .ingredient-option.is-removed small {
    color: var(--color-danger);
  }

  @media (max-width: 460px) {
    .ingredient-option {
      flex-wrap: wrap;
    }
    .ingredient-option small {
      margin-left: 26px;
    }
  }
`;

export const ExtraIngredientsSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 15px;
  padding: 13px;
  border: 1px solid var(--color-border);
  border-radius: 11px;
  background: var(--color-surface);
`;

export const ExtraIngredientsHeader = styled.header`
  display: flex;
  flex-direction: column;
  gap: 4px;

  h4 {
    margin: 0;
    color: var(--color-text);
    font-size: 0.85rem;
  }
  p {
    margin: 0;
    color: var(--color-text-light);
    font-size: 0.72rem;
    line-height: 1.4;
  }
`;

export const ExtraIngredientsForm = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;

  > input {
    flex: 1 1 180px;
    min-width: 0;
  }
  > button {
    flex: 0 0 auto;
  }

  @media (max-width: 400px) {
    align-items: stretch;
    flex-direction: column;
    > button {
      width: 100%;
    }
  }
`;

export const ExtraIngredientsInput = styled.input`
  display: block;
  width: 100%;
  min-width: 0;
  min-height: 41px;
  box-sizing: border-box;
  padding: 8px 11px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  outline: none;
  background: var(--color-white);
  color: var(--color-text);
  font: inherit;
  font-size: 0.8rem;

  &:focus {
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-primary-soft);
  }
`;

export const ExtraIngredientsAddButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 41px;
  padding: 8px 13px;
  border: 1px solid var(--color-accent);
  border-radius: 8px;
  background: var(--color-accent);
  color: var(--color-white);
  font-size: 0.76rem;
  font-weight: 850;
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--color-primary-hover);
  }
  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

export const ExtraIngredientsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
`;

export const ExtraIngredientTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  max-width: 100%;
  padding: 5px 8px 5px 10px;
  border: 1px solid var(--color-border-strong);
  border-radius: 999px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 0.73rem;
  font-weight: 750;
  overflow-wrap: anywhere;
`;

export const ExtraIngredientRemoveButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 19px;
  width: 19px;
  height: 19px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--color-danger-soft);
  color: var(--color-danger);
  font-size: 0.88rem;
  font-weight: 900;
  cursor: pointer;
`;

export const ExtraIngredientsEmpty = styled.p`
  margin: 0;
  color: var(--color-text-light);
  font-size: 0.73rem;
`;
