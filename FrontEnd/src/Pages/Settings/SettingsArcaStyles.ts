import styled from "styled-components";

export const ArcaPanel = styled.div`
  display: grid;
  gap: 24px;
  width: min(100%, 1240px);
  margin: 0 auto;
  min-width: 0;
  color: var(--color-text);


  > header {
    position: relative;
    overflow: hidden;
    padding: clamp(25px, 4vw, 42px);
    border-radius: 22px;
    background: linear-gradient(120deg, var(--color-text) 0%, var(--color-danger) 65%, var(--color-danger) 100%);
    color: var(--color-white);
    box-shadow: 0 14px 35px var(--color-text);

    &::after {
      content: "";
      position: absolute;
      width: 260px;
      height: 260px;
      right: -70px;
      top: -130px;
      border: 1px solid var(--color-white);
      border-radius: 50%;
      box-shadow: 0 0 0 25px var(--color-white),
                  0 0 0 55px var(--color-white);
      pointer-events: none;
    }
  }

  > header h2 {
    position: relative;
    z-index: 1;
    margin: 0;
    font-size: clamp(1.65rem, 3vw, 2.2rem);
    letter-spacing: -.045em;
  }

  > header p {
    position: relative;
    z-index: 1;
    max-width: 700px;
    margin: 10px 0 0;
    color: var(--color-white);
    font-size: .91rem;
    line-height: 1.7;
  }

  > section {
    position: relative;
    display: grid;
    gap: 22px;
    min-width: 0;
    padding: clamp(20px, 3vw, 30px);
    border: 1px solid var(--color-border);
    border-radius: 17px;
    background: var(--color-white);
    box-shadow: 0 7px 25px var(--color-text);
  }

  > section form {
    display: grid;
    gap: 22px;
  }

  @media (max-width: 600px) {
    gap: 16px;

    > section {
      padding: 18px 14px;
      border-radius: 14px;
    }
  }
`;

export const ArcaIntro = styled.header`
  display: grid;
  gap: 8px;

  h2 {
    margin: 0;
    font-size: clamp(1.4rem, 2.4vw, 1.9rem);
    letter-spacing: -.035em;
    color: var(--color-white);

  }

  p {
    max-width: 760px;
    margin: 0;
    color: var(--color-white);
    font-size: .9rem;
    line-height: 1.65;
  }
`;

export const ArcaCard = styled.section``;

export const ArcaCardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;

  h3 {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0;
    color: var(--color-text);
    font-size: 1.08rem;
    font-weight: 850;
    letter-spacing: -.025em;
  }

  h3 svg {
    display: grid;
    flex: 0 0 auto;
    box-sizing: content-box;
    padding: 11px;
    border-radius: 12px;
    background: var(--color-surface-muted);
    color: var(--color-danger);
  }
`;

export const ArcaBadge = styled.span<{ $ok: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 13px;
  border: 1px solid ${({ $ok }) => $ok ? "var(--color-success-soft)" : "var(--color-warning-soft)"};
  border-radius: 8px;
  background: ${({ $ok }) => $ok ? "var(--color-surface-muted)" : "var(--color-surface-muted)"};
  color: ${({ $ok }) => $ok ? "var(--color-success)" : "var(--color-danger)"};
  font-size: .75rem;
  font-weight: 850;
  white-space: nowrap;

  &::before {
    content: "";
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: currentColor;
  }
`;

export const ArcaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;

  > * {
    min-width: 0;
  }

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
    gap: 15px;
  }
`;

export const ArcaField = styled.label`
  display: grid;
  gap: 9px;
  min-width: 0;
  color: var(--color-danger);
  font-size: .82rem;
  font-weight: 800;

  input,
  select {
    width: 100%;
    min-width: 0;
    min-height: 53px;
    padding: 0 15px;
    border: 1.5px solid var(--color-surface-muted);
    border-radius: 10px;
    outline: none;
    background: var(--color-white);
    color: var(--color-text);
    font-family: inherit;
    font-size: .91rem;
    font-weight: 550;
    box-sizing: border-box;
    transition: border-color .2s, background .2s, box-shadow .2s;
  }

  input::placeholder {
    color: var(--color-border);
    font-weight: 450;
  }

  input:hover,
  select:hover {
    border-color: var(--color-danger);
    background: var(--color-white);
  }

  input:focus,
  select:focus {
    border-color: var(--color-danger);
    background: var(--color-white);
    box-shadow: 0 0 0 4px var(--color-danger);
  }

  input:disabled,
  select:disabled {
    opacity: .55;
    cursor: not-allowed;
  }

  input[type="number"] {
    appearance: textfield;
    -moz-appearance: textfield;
  }

  input[type="number"]::-webkit-inner-spin-button,
  input[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  select {
    cursor: pointer;
  }
`;

export const ArcaButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 49px;
  padding: 0 21px;
  border: 1px solid var(--color-danger);
  border-radius: 9px;
  background: var(--color-danger);
  color: var(--color-white);
  font-family: inherit;
  font-size: .84rem;
  font-weight: 850;
  cursor: pointer;
  transition: .2s ease;

  &:hover:not(:disabled) {
    border-color: var(--color-danger);
    background: var(--color-danger);
    box-shadow: 0 6px 15px var(--color-danger);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 3px solid var(--color-danger);
    outline-offset: 3px;
  }

  &:disabled {
    opacity: .45;
    cursor: not-allowed;
  }

  svg {
    flex: 0 0 auto;
  }

  @media (max-width: 560px) {
    width: 100%;
  }
`;

export const ArcaSecondaryButton = styled(ArcaButton)`
  border-color: var(--color-surface-muted);
  background: var(--color-white);
  color: var(--color-danger);

  &:hover:not(:disabled) {
    border-color: var(--color-danger);
    background: var(--color-surface-muted);
    color: var(--color-danger);
  }
`;

export const ArcaNote = styled.p`
  margin: 0;
  color: var(--color-text-secondary);
  font-size: .85rem;
  line-height: 1.7;
`;

export const ArcaStatusBox = styled.div<{ $ok: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 15px 17px;
  border: 1px solid ${({ $ok }) => $ok ? "var(--color-success-soft)" : "var(--color-warning-soft)"};
  border-left: 4px solid ${({ $ok }) => $ok ? "var(--color-success)" : "var(--color-danger-soft)"};
  border-radius: 9px;
  background: ${({ $ok }) => $ok ? "var(--color-surface-muted)" : "var(--color-surface-muted)"};
  color: ${({ $ok }) => $ok ? "var(--color-success)" : "var(--color-danger)"};
  font-size: .84rem;
  line-height: 1.65;

  svg {
    flex: 0 0 auto;
    margin-top: 1px;
  }
`;

export const ArcaFileInput = styled.label`
  display: grid;
  gap: 12px;
  min-width: 0;
  padding: 20px;
  border: 1.5px dashed var(--color-warning);
  border-radius: 12px;
  background: var(--color-surface-muted);
  color: var(--color-danger);
  font-size: .84rem;
  font-weight: 850;
  cursor: pointer;
  transition: .2s ease;

  &:hover {
    border-color: var(--color-danger);
    background: var(--color-surface-muted);
  }

  input[type="file"] {
    display: block;
    width: 100%;
    min-width: 0;
    padding: 10px;
    border: 1px solid var(--color-surface-muted);
    border-radius: 8px;
    background: var(--color-white);
    color: var(--color-text-secondary);
    font-family: inherit;
    font-size: .78rem;
    cursor: pointer;
  }

  input[type="file"]::file-selector-button {
    margin-right: 12px;
    padding: 9px 13px;
    border: 0;
    border-radius: 6px;
    background: var(--color-danger);
    color: var(--color-white);
    font-family: inherit;
    font-size: .76rem;
    font-weight: 800;
    cursor: pointer;
  }

  input[type="file"]::file-selector-button:hover {
    background: var(--color-danger);
  }
`;

export const ArcaActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 11px;
  margin-top: 3px;

  @media (max-width: 560px) {
    flex-direction: column;

    > button {
      width: 100%;
    }
  }
`;

export const ArcaValue = styled.div`
  display: grid;
  align-content: start;
  gap: 9px;
  min-width: 0;
  padding: 17px;
  border: 1px solid var(--color-surface-muted);
  border-radius: 10px;
  background: var(--color-white);

  span {
    color: var(--color-text-secondary);
    font-size: .73rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: .045em;
  }

  strong {
    color: var(--color-text);
    font-size: .88rem;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }
`;