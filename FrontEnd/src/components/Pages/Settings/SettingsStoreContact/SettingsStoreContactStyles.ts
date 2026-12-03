import styled from "styled-components";

export const StoreContactPanel = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, .85fr);
  align-items: center;
  gap: clamp(18px, 3vw, 34px);
  width: min(100%, 980px);
  margin: 0 auto;
  padding: clamp(18px, 3vw, 30px);
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: linear-gradient(135deg, var(--color-surface), var(--color-surface-hover));
  box-shadow: 0 10px 30px var(--color-text);
  @media (max-width: 760px) { grid-template-columns: 1fr; }
`;

export const StoreContactCopy = styled.div`
  display: grid;
  gap: 10px;
  min-width: 0;
  strong { display: flex; align-items: center; gap: 10px; color: var(--color-text); font-size: 1.08rem; }
  strong svg { color: var(--color-success); font-size: 1.45rem; }
  p { max-width: 520px; margin: 0; color: var(--color-text-secondary); font-size: .88rem; line-height: 1.65; }
`;

export const StoreContactForm = styled.form`
  display: grid;
  gap: 10px;
  min-width: 0;
  padding: 18px;
  border: 1px solid var(--color-border);
  border-radius: 15px;
  background: var(--color-surface);
  box-shadow: 0 5px 16px var(--color-text);
  label { color: var(--color-text); font-size: .8rem; font-weight: 800; }
  input {
    width: 100%; min-width: 0; min-height: 46px; padding: 11px 13px;
    border: 1px solid var(--color-border); border-radius: 11px;
    background: var(--color-surface); color: var(--color-text);
    font: inherit; box-sizing: border-box;
    &:focus { outline: 0; border-color: var(--color-accent); box-shadow: 0 0 0 3px var(--color-primary-soft); }
    &:disabled { opacity: .6; cursor: wait; }
  }
`;

export const StoreContactActions = styled.div`
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
  button {
    display: inline-flex; align-items: center; justify-content: center;
    min-height: 44px; width: 100%; padding: 10px 16px;
    border: 1px solid var(--color-primary); border-radius: 11px;
    background: var(--color-primary); color: var(--color-white);
    font: inherit; font-size: .82rem; font-weight: 800; cursor: pointer;
    transition: background .18s ease, transform .18s ease;
    &:hover:not(:disabled) { background: var(--color-primary-hover); transform: translateY(-1px); }
    &:disabled { opacity: .5; cursor: not-allowed; transform: none; }
  }
`;

export const StoreContactMessage = styled.p<{ $error?: boolean }>`
  margin: 0; padding: 10px 12px; border-radius: 10px;
  background: ${({ $error }) => $error ? "var(--color-danger-soft)" : "var(--color-success-soft)"};
  color: ${({ $error }) => $error ? "var(--color-danger)" : "var(--color-success)"};
  font-size: .78rem; line-height: 1.5;
`;
