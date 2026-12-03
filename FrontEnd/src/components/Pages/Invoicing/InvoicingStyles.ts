import styled from "styled-components";

export const InvoicePage = styled.div`
  display: grid;
  gap: 22px;
  width: min(100%, 1440px);
  margin: 0 auto;
  padding: clamp(4px, 1vw, 14px);
  color: var(--color-text);
  min-width: 0;
`;

export const InvoiceHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  padding: 4px 2px 10px;
  h1 { display: flex; align-items: center; gap: 10px; margin: 0; font-size: clamp(1.45rem, 2.4vw, 2rem); letter-spacing: -.035em; }
  h1 svg { flex: 0 0 auto; color: var(--color-accent); }
  p { margin: 7px 0 0; color: var(--color-text-secondary); line-height: 1.5; }
  @media (max-width: 560px) { align-items: stretch; > button { width: 100%; } }
`;

export const InvoicePanel = styled.section`
  display: grid;
  gap: 18px;
  min-width: 0;
  padding: clamp(16px, 2.2vw, 26px);
  border: 1px solid var(--color-border);
  border-radius: 20px;
  background: var(--color-surface);
  box-shadow: 0 8px 26px var(--color-text);
  h2 { margin: 0; color: var(--color-text); font-size: 1.08rem; letter-spacing: -.015em; }
  form { display: grid; gap: 16px; }
`;

export const InvoicePanelHeading = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  > div { display: grid; gap: 6px; min-width: 0; }
`;

export const InvoiceBadge = styled.span<{ $ok: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: fit-content;
  padding: 7px 12px;
  border: 1px solid ${({ $ok }) => $ok ? "var(--color-success-soft)" : "var(--color-warning-soft)"};
  border-radius: 999px;
  background: ${({ $ok }) => $ok ? "var(--color-surface-muted)" : "var(--color-surface-muted)"};
  color: ${({ $ok }) => $ok ? "var(--color-success)" : "var(--color-danger)"};
  font-size: .76rem;
  font-weight: 800;
  white-space: nowrap;
`;

export const InvoiceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 185px), 1fr));
  gap: 12px;
`;

export const InvoiceMetric = styled.div`
  display: grid;
  align-content: start;
  gap: 7px;
  min-width: 0;
  min-height: 82px;
  padding: 15px;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: linear-gradient(145deg, var(--color-background), var(--color-surface));
  span { color: var(--color-text-secondary); font-size: .75rem; font-weight: 700; }
  strong { color: var(--color-text); font-size: 1rem; line-height: 1.4; overflow-wrap: anywhere; }
`;

export const InvoiceField = styled.label`
  display: grid;
  gap: 7px;
  min-width: 0;
  color: var(--color-text);
  font-size: .8rem;
  font-weight: 750;
  input, select {
    width: 100%;
    min-width: 0;
    min-height: 46px;
    padding: 10px 12px;
    border: 1px solid var(--color-border);
    border-radius: 11px;
    background: var(--color-background);
    color: var(--color-text);
    font: inherit;
    font-weight: 500;
    box-sizing: border-box;
    transition: border-color .18s ease, box-shadow .18s ease;
  }
  input:focus, select:focus { outline: 0; border-color: var(--color-accent); box-shadow: 0 0 0 3px var(--color-danger); }
  input:disabled, select:disabled { opacity: .7; cursor: not-allowed; }
`;

export const InvoiceFormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  > * { min-width: 0; }
  @media (max-width: 760px) { grid-template-columns: 1fr; }
`;

export const InvoiceButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 45px;
  padding: 10px 17px;
  border: 1px solid var(--color-primary);
  border-radius: 11px;
  background: var(--color-primary);
  color: var(--color-white);
  font: inherit;
  font-size: .84rem;
  font-weight: 800;
  cursor: pointer;
  transition: transform .18s ease, background .18s ease, box-shadow .18s ease;
  &:hover:not(:disabled) { background: var(--color-danger); box-shadow: 0 7px 16px var(--color-danger); transform: translateY(-1px); }
  &:focus-visible { outline: 3px solid var(--color-danger); outline-offset: 2px; }
  &:disabled { opacity: .5; cursor: not-allowed; transform: none; box-shadow: none; }
`;

export const InvoiceSecondaryButton = styled(InvoiceButton)`
  border-color: var(--color-border);
  background: var(--color-surface);
  color: var(--color-primary);
  &:hover:not(:disabled) { border-color: var(--color-accent); background: var(--color-background); }
`;

export const InvoiceNote = styled.p`
  margin: 0;
  color: var(--color-text-secondary);
  font-size: .84rem;
  line-height: 1.6;
`;

export const InvoiceAlert = styled.div<{ $ok: boolean }>`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px 15px;
  border: 1px solid ${({ $ok }) => $ok ? "var(--color-success-soft)" : "var(--color-warning-soft)"};
  border-radius: 13px;
  background: ${({ $ok }) => $ok ? "var(--color-surface-muted)" : "var(--color-surface-muted)"};
  color: ${({ $ok }) => $ok ? "var(--color-success)" : "var(--color-danger)"};
  font-size: .83rem;
  line-height: 1.55;
  svg { flex: 0 0 auto; margin-top: 1px; }
`;

export const InvoiceTableWrap = styled.div`
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--color-border);
  border-radius: 13px;
  table { width: 100%; min-width: 760px; border-collapse: separate; border-spacing: 0; }
  th, td { padding: 13px 14px; border-bottom: 1px solid var(--color-border); text-align: left; }
  th { background: var(--color-background); color: var(--color-text-secondary); font-size: .72rem; font-weight: 850; white-space: nowrap; }
  td { color: var(--color-text); font-size: .8rem; }
  tbody tr:last-child td { border-bottom: 0; }
  tbody tr:hover { background: var(--color-danger); }
  @media (max-width: 600px) { border-radius: 10px; }
`;

export const InvoiceActions = styled.div`
  display: flex;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 2px;
  @media (max-width: 560px) { > button { width: 100%; } }
`;
