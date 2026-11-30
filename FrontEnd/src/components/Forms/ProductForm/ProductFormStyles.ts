import styled from "styled-components";
import { InputStyles } from "../../Utils/GlobalStyles.ts";

                                                   
export const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  width: 100%;
  min-width: 0;
  min-height: 100%;
  box-sizing: border-box;
  color: var(--color-text);

    
                                                                
                                                             
                                                              
     
  container-name: product-form;
  container-type: inline-size;

  ${InputStyles}

  .fieldsForm {
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;

    > * {
      min-width: 0;
      box-sizing: border-box;
    }
  }

  .product-main-grid {
    display: grid;
    grid-template-columns: minmax(165px, 205px) minmax(0, 1fr);
    align-items: stretch;
    gap: 16px;
    width: 100%;
    min-width: 0;
  }

  .product-fields-grid {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 15px;
    min-width: 0;
  }

  .twoItems {
    display: grid;
    grid-template-columns: minmax(0, 1.6fr) minmax(125px, 0.8fr);
    align-items: start;
    gap: 12px;
    width: 100%;
    min-width: 0;

    > * {
      min-width: 0;
      width: 100%;
    }
  }

  .category-discount-row {
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  }

  .product-details-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.3fr) minmax(250px, 0.9fr);
    align-items: start;
    gap: 14px;
    width: 100%;
    min-width: 0;
  }

  .product-image-group {
    height: 100%;
    min-height: 100%;
    padding: 13px;
    border: 1px solid var(--color-border);
    border-radius: 12px;
    background: var(--color-surface-muted);

    .product-image-content {
      display: flex;
      flex-direction: column;
      gap: 11px;
      min-width: 0;
    }

    .product-image-preview {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 128px;
      overflow: hidden;
      border: 1px dashed var(--color-border);
      border-radius: 9px;
      background: var(--color-white);

      img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      span {
        color: var(--color-text-secondary);
        font-size: 0.8rem;
        font-weight: 650;
      }
    }

    .product-image-controls {
      display: flex;
      flex-direction: column;
      align-items: stretch;
      gap: 7px;
      min-width: 0;
      width: 100%;

      .product-file-input {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        clip-path: inset(50%);
        border: 0;
      }

      .product-file-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        min-height: 40px;
        box-sizing: border-box;
        padding: 9px 12px;
        border: 1px solid var(--color-primary);
        border-radius: 8px;
        background: var(--color-primary);
        color: var(--color-white);
        font-size: 0.76rem;
        font-weight: 750;
        line-height: 1.2;
        text-align: center;
        cursor: pointer;
        transition: filter 160ms ease, transform 160ms ease;

        &:hover { filter: brightness(1.1); }
        &:active { transform: translateY(1px); }
      }

      .product-file-name {
        display: block;
        width: 100%;
        min-width: 0;
        box-sizing: border-box;
        padding: 7px 9px;
        overflow: hidden;
        border: 1px solid var(--color-border);
        border-radius: 7px;
        background: var(--color-white);
        color: var(--color-text-secondary);
        font-size: 0.7rem;
        line-height: 1.35;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      small {
        color: var(--color-text-secondary);
        font-size: 0.71rem;
        line-height: 1.4;
      }
    }
  }

  @media (max-width: 760px) {
    .product-main-grid {
      grid-template-columns: minmax(145px, 175px) minmax(0, 1fr);
      gap: 10px;
    }

    .product-details-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;
    }

    .product-image-group {
      padding: 9px;

      .product-image-preview {
        height: 108px;
      }
    }
  }

  @media (max-width: 560px) {
    .product-main-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .product-image-group {
      .product-image-content {
        display: grid;
        grid-template-columns: 112px minmax(0, 1fr);
        align-items: center;
        gap: 10px;
      }

      .product-image-preview {
        height: 90px;
      }
    }

    .twoItems,
    .category-discount-row {
      grid-template-columns: minmax(0, 1fr) minmax(95px, 0.65fr);
      gap: 9px;
    }
  }

  @media (max-width: 380px) {
    .twoItems,
    .category-discount-row {
      grid-template-columns: minmax(0, 1fr);
      gap: 10px;
    }

    .product-image-group {
      .product-image-content {
        grid-template-columns: 86px minmax(0, 1fr);
      }
    }
  }

    
                                   
                                                               
                                                         
     
  @container product-form (max-width: 620px) {
    .fieldsForm {
      gap: 13px;
    }

    .product-main-grid,
    .product-details-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 12px;
    }

    .product-fields-grid {
      gap: 12px;
    }

    .twoItems,
    .category-discount-row {
      grid-template-columns: minmax(0, 1fr);
      gap: 11px;
    }

    .product-image-group {
      min-height: 0;
      height: auto;

      .product-image-content {
        display: grid;
        grid-template-columns: 104px minmax(0, 1fr);
        align-items: center;
        gap: 12px;
      }

      .product-image-preview {
        height: 94px;
      }
    }

    .product-details-grid {
      align-items: stretch;
    }

    .ingredients-group,
    .garnish-group {
      width: 100%;
      min-width: 0;
    }
  }

  @container product-form (max-width: 390px) {
    .product-image-group {
      padding: 9px;

      .product-image-content {
        grid-template-columns: minmax(0, 1fr);
        gap: 9px;
      }

      .product-image-preview {
        width: 100%;
        height: 145px;
      }
    }

    .product-image-controls {
      .product-file-button {
        min-height: 42px;
        font-size: 0.8rem;
      }

      .product-file-name {
        font-size: 0.72rem;
      }
    }

    .garnish-toggle {
      align-items: flex-start;
      padding: 11px;

      .garnish-toggle-copy strong {
        font-size: 0.78rem;
      }
    }
  }
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;

  > label:not(.garnish-toggle) {
    color: var(--color-text);
    font-size: 0.82rem;
    font-weight: 750;
    line-height: 1.25;
  }

  input:not([type="checkbox"]),
  select,
  textarea {
    display: block;
    width: 100%;
    min-width: 0;
    min-height: 44px;
    box-sizing: border-box;
    padding: 12px 13px;
    border: 1px solid var(--color-border);
    border-radius: 9px;
    background: var(--color-white);
    color: var(--color-text);
    font: inherit;
    font-size: 0.88rem;
    font-weight: 500;
    outline: none;
    transition:
      border-color 180ms ease,
      background-color 180ms ease,
      box-shadow 180ms ease;

    &::placeholder {
      color: var(--color-text-secondary);
      font-weight: 400;
      opacity: 0.9;
    }

    &:hover:not(:disabled) {
      border-color: var(--color-accent);
    }

    &:focus {
      border-color: var(--color-primary);
      background: var(--color-white);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 0.1%, var(--color-surface));
    }

    &:disabled {
      background: var(--color-surface-muted);
      color: var(--color-text-secondary);
      cursor: not-allowed;
    }
  }

  > small {
    color: var(--color-text-secondary);
    font-size: 0.72rem;
    line-height: 1.4;
  }

  input[type="number"] {
    appearance: textfield;
    -moz-appearance: textfield;

    &::-webkit-inner-spin-button,
    &::-webkit-outer-spin-button {
      margin: 0;
      appearance: none;
      -webkit-appearance: none;
    }
  }

  .category-input {
    position: relative;
    display: flex;
    align-items: stretch;
    width: 100%;
    min-width: 0;

    input,
    select {
      flex: 1 1 0;
      width: 0;
      max-width: none;
      min-width: 0;
      min-height: 40px;
    }
  }

  &.discount-field > small {
    font-size: 0.66rem;
  }

  &.ingredients-group {
    gap: 6px;
  }

  &.garnish-group {
    gap: 8px;
  }

  .garnish-toggle {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    min-height: 64px;
    box-sizing: border-box;
    padding: 10px 12px;
    border: 1px solid var(--color-border);
    border-radius: 10px;
    background: var(--color-white);
    cursor: pointer;
    transition:
      border-color 180ms ease,
      background-color 180ms ease;

    &:hover {
      border-color: var(--color-accent);
      background: var(--color-surface-muted);
    }

    &:has(.garnish-checkbox:checked) {
      border-color: var(--color-accent);
      background: var(--color-primary-soft);
    }

    .garnish-checkbox {
      appearance: auto;
      -webkit-appearance: checkbox;
      width: 18px;
      height: 18px;
      min-height: 18px;
      flex: 0 0 18px;
      margin: 0 !important;
      padding: 0;
      accent-color: var(--color-primary);
      cursor: pointer;
      box-shadow: none;
    }

    .garnish-toggle-copy {
      display: flex;
      flex-direction: column;
      gap: 3px;
      flex: 1;
      min-width: 0;

      strong {
        color: var(--color-primary);
        font-size: 0.82rem;
        font-weight: 800;
        line-height: 1.3;
      }

      small {
        color: var(--color-text-secondary);
        font-size: 0.69rem;
        line-height: 1.35;
      }
    }
  }

  .garnish-options {
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 10px;
    border: 1px solid var(--color-border);
    border-radius: 9px;
    background: var(--color-surface-muted);
    animation: garnishReveal 180ms ease-out;

    > label {
      color: var(--color-text);
      font-size: 0.76rem;
      font-weight: 750;
    }

    input {
      background: var(--color-white);
    }

    small {
      color: var(--color-text-secondary);
      font-size: 0.68rem;
      line-height: 1.35;
    }
  }

  @keyframes garnishReveal {
    from { opacity: 0; transform: translateY(-3px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

export const ErrorText = styled.span`
  display: flex;
  align-items: flex-start;
  gap: 5px;
  margin-top: 1px;
  color: var(--color-danger);
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1.35;
  overflow-wrap: anywhere;

  &::before {
    content: "!";
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 13px;
    height: 13px;
    flex: 0 0 13px;
    margin-top: 1px;
    border: 1px solid currentColor;
    border-radius: 50%;
    font-size: 0.58rem;
    font-weight: 800;
  }
`;

export const FormActions = styled.div`
  display: none;
`;

export const CategorySuggestions = styled.div`
  position: absolute;
  top: calc(100% + 5px);
  left: 0;
  z-index: 50;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-height: 180px;
  overflow-y: auto;
  padding: 4px;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  background: var(--color-white);
  box-shadow: 0 6px 20px color-mix(in srgb, var(--color-text) 7%, color-mix(in srgb, var(--color-surface) 0%, var(--color-surface) 0%));
  overscroll-behavior: contain;

  &::-webkit-scrollbar { width: 5px; }
  &::-webkit-scrollbar-thumb {
    border-radius: 10px;
    background: var(--color-accent);
  }
`;

export const CategorySuggestion = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 36px;
  padding: 8px 10px;
  border: none;
  border-radius: 7px;
  background: rgb(from var(--color-surface) r g b / 0);
  color: var(--color-text);
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
  transition: background 150ms ease;

  &:hover,
  &:focus-visible {
    background: var(--color-primary-soft);
    outline: none;
  }
`;

export const IngredientSuggestions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 10px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface-muted);

  .ingredient-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    max-height: 112px;
    overflow-y: auto;
    padding: 1px;
    overscroll-behavior: contain;

    &::-webkit-scrollbar { width: 5px; }
    &::-webkit-scrollbar-thumb {
      border-radius: 10px;
      background: var(--color-accent);
    }
  }

  .no-ingredients {
    margin: 0;
    color: var(--color-text-secondary);
    font-size: 0.73rem;
    line-height: 1.4;
  }
`;

export const IngredientSuggestionsTitle = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 5px;

  span {
    color: var(--color-primary);
    font-size: 0.76rem;
    font-weight: 800;
  }

  small {
    color: var(--color-text-secondary);
    font-size: 0.68rem;
  }
`;

export const IngredientChip = styled.button<{ $selected: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  min-height: 30px;
  max-width: 100%;
  padding: 5px 9px;
  border: 1px solid ${({ $selected }) =>
    $selected ? "var(--color-primary)" : "var(--color-border)"};
  border-radius: 18px;
  background: ${({ $selected }) =>
    $selected ? "var(--color-primary)" : "var(--color-white)"};
  color: ${({ $selected }) =>
    $selected ? "var(--color-white)" : "var(--color-text)"};
  font: inherit;
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
  transition:
    background 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    transform 160ms ease;

  svg { flex-shrink: 0; font-size: 0.62rem; }

  &:hover {
    border-color: var(--color-primary);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }
`;

export const FileInput = styled.input`
  width: 100%;
  min-width: 0;
  height: 46px;
  padding: 6px;
  border: 1px solid var(--color-border, var(--color-surface-muted));
  border-radius: 10px;
  background: var(--color-white);
  color: var(--color-accent);
  font-size: 0.78rem;
  overflow: hidden;

  &::file-selector-button {
    height: 34px;
    padding: 0 12px;
    margin-right: 8px;
    border: none;
    border-radius: 7px;
    background: var(--color-primary, var(--color-primary));
    color: var(--color-white);
    font-weight: 700;
    font-size: 0.75rem;
    cursor: pointer;
    transition: background 0.2s ease;
  }

  &::file-selector-button:hover {
    filter: brightness(1.12);
  }

  &:focus {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }

  @media (max-width: 480px) {
    font-size: 0.7rem;

    &::file-selector-button {
      padding: 0 8px;
      font-size: 0.7rem;
    }
  }
`;