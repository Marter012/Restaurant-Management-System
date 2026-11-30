import styled from "styled-components";

export const SearchInputContainer = styled.label`
  min-width: 0;
  min-height: 43px;
  height: 43px;
  flex: 1 1 220px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 13px;
  box-sizing: border-box;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm, 10px);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  transition:
    border-color var(--transition-normal, 0.18s ease),
    box-shadow var(--transition-normal, 0.18s ease);

  &:focus-within {
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px var(--color-primary-soft);
  }

  > svg {
    width: 17px;
    height: 17px;
    flex: 0 0 auto;
  }

  input {
    width: 100%;
    min-width: 0;
    height: 100%;
    padding: 0;
    border: 0;
    outline: 0;
    background: rgb(from var(--color-surface) r g b / 0);
    color: var(--color-text);
    font: inherit;
    font-size: 14px;
  }

  input::placeholder {
    color: var(--color-text-secondary);
    opacity: 1;
  }

  button {
    width: 28px;
    height: 28px;
    min-width: 28px;
    min-height: 28px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    border-radius: 7px;
    background: rgb(from var(--color-surface) r g b / 0);
    color: var(--color-text-secondary);
    cursor: pointer;
  }

  button:hover {
    color: var(--color-text);
    background: var(--color-surface-muted);
  }

  button svg {
    width: 18px;
    height: 18px;
  }

  @media (max-width: 380px) {
    height: 39px;
    min-height: 39px;

    input {
      font-size: 12px;
    }
  }
`;
