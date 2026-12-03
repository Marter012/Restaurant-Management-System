import styled from "styled-components";

export const CustomerSection = styled.section`
  width: 100%; margin: 0 auto; color: var(--color-text); display: grid; gap: 18px;
`;
export const CustomerTop = styled.header`
  display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; padding: 5px 2px;
  span { color: var(--color-accent); font-size: .7rem; font-weight: 900; letter-spacing: .13em; }
  h2 { margin: 7px 0; font-size: clamp(1.4rem, 2.5vw, 2rem); }
  p { margin: 0; color: var(--color-text-secondary); font-size: .84rem; line-height: 1.5; }
  > button { display: inline-flex; align-items: center; justify-content:center; gap: 8px; min-height:48px; flex: 0 0 auto; padding: 10px 18px; border: 1px solid var(--color-border); border-radius: 10px; background: var(--color-surface); color: var(--color-primary); font: inherit; font-weight: 750; cursor: pointer; &:disabled { opacity: .55; cursor: wait; } }
  @media (max-width: 600px) { flex-direction: column; > button { width: 100%; justify-content: center; } }
`;
export const CustomerOrdersGrid = styled.div`
  display: grid; grid-template-columns: minmax(240px, 320px) minmax(0, 1fr); align-items: start; gap: 16px;
  @media (max-width: 760px) { grid-template-columns: 1fr; }
`;
export const CustomerPhoneList = styled.aside`
  display: grid; align-content: start; gap: 9px; min-width: 0; padding: 14px; border: 1px solid var(--color-border); border-radius: 14px; background: var(--color-surface);
  h3 { display: flex; align-items: center; gap: 8px; margin: 0 0 3px; font-size: .96rem; }
  h3 small { margin-left: auto; padding: 3px 8px; border-radius: 99px; background: var(--color-primary-soft); color: var(--color-primary); }
  .empty { margin: 5px 0; color: var(--color-text-secondary); font-size: .82rem; }
`;
export const CustomerSearch = styled.label`
  display: flex; align-items: center; gap: 8px; padding: 0 10px; min-height: 40px; border: 1px solid var(--color-border); border-radius: 9px; color: var(--color-text-secondary);
  input { width: 100%; min-width: 0; border: 0; outline: 0; background: transparent; color: var(--color-text); font: inherit; font-size: .8rem; }
`;
export const CustomerPhoneRow = styled.button<{ $active: boolean }>`
  display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; padding: 10px; border: 1px solid ${({ $active }) => $active ? "var(--color-accent)" : "var(--color-border)"}; border-radius: 9px; background: ${({ $active }) => $active ? "var(--color-primary-soft)" : "var(--color-surface)"}; color: var(--color-primary); text-align: left; cursor: pointer;
  span { display: grid; gap: 3px; min-width: 0; } strong { overflow-wrap: anywhere; font-size: .85rem; } small { color: var(--color-text-secondary); font-size: .68rem; }
`;
export const CustomerOrdersPanel = styled.section`
  display: grid; align-content: start; gap: 12px; min-width: 0; min-height: 260px; padding: 16px; border: 1px solid var(--color-border); border-radius: 14px; background: var(--color-surface);
  > h3 { display: flex; align-items: center; gap: 8px; margin: 0; font-size: 1rem; overflow-wrap: anywhere; }
  .empty { margin: 8px 0; padding: 28px 12px; border: 1px dashed var(--color-border); border-radius: 10px; color: var(--color-text-secondary); text-align: center; font-size: .84rem; }
  .orders-list { display: grid; gap: 12px; }
  .order-card { display: grid; gap: 12px; width: 100%; min-width: 0; padding: 16px; border: 1px solid var(--color-border); border-radius: 12px; background: var(--color-surface-hover); color: var(--color-text); font: inherit; text-align:left; cursor:pointer; transition: border-color .15s ease, transform .15s ease, box-shadow .15s ease; &:hover { border-color:var(--color-accent); transform:translateY(-1px); box-shadow:0 8px 20px #102b3b12; } &:focus-visible { outline:3px solid var(--color-accent); outline-offset:2px; } }
  .badges { display: flex; flex-wrap: wrap; gap: 6px; }
  .badge { padding: 5px 8px; border-radius: 99px; font-size: .67rem; font-weight: 800; }
  .badge.success { background: var(--color-success-soft); color: var(--color-success); }
  .badge.warning { background: var(--color-warning-soft); color: var(--color-warning); }
  .badge.muted, .badge.neutral { background: var(--color-primary-soft); color: var(--color-primary); }
  .badge.danger { background: var(--color-danger-soft); color: var(--color-danger); }
  dl { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 175px), 1fr)); gap: 9px; margin: 0; }
  dl div { display: grid; gap: 3px; min-width: 0; } dt { color: var(--color-text-secondary); font-size: .67rem; } dd { margin: 0; overflow-wrap: anywhere; font-size: .78rem; font-weight: 650; }
  .items { display: grid; gap: 6px; padding-top: 10px; border-top: 1px solid var(--color-border); font-size: .78rem; }
  .items > div { display: flex; justify-content: space-between; gap: 12px; } .items span { min-width: 0; overflow-wrap: anywhere; } .items b { white-space: nowrap; }
  .note { margin: 0; padding: 9px; border-radius: 8px; background: var(--color-surface); font-size: .75rem; overflow-wrap: anywhere; }
`;

export const CustomerOrderModal = styled.div`
  display:grid; gap:14px; color:var(--color-text);
  > div:first-child { display:grid; gap:4px; } > div:first-child span, > p { margin:0; color:var(--color-text-secondary); }
  .badges { display:flex; flex-wrap:wrap; gap:7px; }
  .badge { padding:6px 9px; border-radius:99px; background:var(--color-primary-soft); color:var(--color-primary); font-size:.75rem; font-weight:800; }
  .badge.danger { background:var(--color-danger-soft); color:var(--color-danger); }
  .items { display:grid; gap:8px; padding-top:12px; border-top:1px solid var(--color-border); }
  .items > div { display:flex; justify-content:space-between; gap:12px; } .items span { overflow-wrap:anywhere; }
  .modal-total { font-size:1.1rem; }
`;
export const CustomerOrderActions = styled.div`
  display:flex; flex-wrap:wrap; gap:9px; width:100%;
  button { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:44px; flex:1 1 190px; padding:10px 14px; border:1px solid var(--color-border); border-radius:10px; background:var(--color-surface); color:var(--color-primary); font:inherit; font-weight:750; cursor:pointer; }
  button:disabled { opacity:.6; cursor:wait; }
`;
export const CustomerSummary = styled.div`
  display: flex; justify-content: space-between; align-items: flex-start; gap: 12px;
  div { display: grid; gap: 4px; } span { font-weight: 900; font-size: .84rem; } small { color: var(--color-text-secondary); font-size: .7rem; }
  > strong { color: var(--color-primary); font-size: .98rem; white-space: nowrap; }
`;
export const CustomerStatus = styled.p`
  margin: 0; padding: 10px 12px; border-radius: 9px; background: var(--color-danger-soft); color: var(--color-danger); font-size: .8rem;
`;
