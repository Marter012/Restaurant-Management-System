import styled from "styled-components";

export const GarnishesContainer = styled.section`
  display: flex;
  flex-direction: column;
  gap: 22px;
  width: 100%;
  color: var(--color-text);
`;

export const GarnishPageIntro = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  .eyebrow { display: block; margin-bottom: 7px; color: var(--color-primary); font-size: 0.68rem; font-weight: 800; letter-spacing: 0.12em; }
  @media (max-width: 620px) { align-items: stretch; flex-direction: column; }
`;

export const GarnishIntroCopy = styled.div`
  min-width: 0;
  h2 { margin: 0 0 5px; font-size: clamp(1.35rem, 2vw, 1.8rem); letter-spacing: -0.04em; }
  p { margin: 0; font-size: 0.9rem; }
`;

export const GarnishCreateButton = styled.button`
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 46px;
  padding: 0 18px;
  border: 1px solid var(--color-primary);
  border-radius: 12px;
  background: var(--color-primary);
  color: var(--color-white);
  font-weight: 750;
  box-shadow: 0 5px 14px color-mix(in srgb, var(--color-primary) 16%, transparent);
  &:hover { background: var(--color-primary-hover); transform: translateY(-1px); }
  @media (max-width: 620px) { width: 100%; }
`;

export const GarnishStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  @media (max-width: 680px) { grid-template-columns: 1fr; gap: 9px; }
`;

export const GarnishStat = styled.div`
  display: flex;
  align-items: center;
  gap: 13px;
  min-width: 0;
  padding: 15px 17px;
  border: 1px solid var(--color-border);
  border-radius: 15px;
  background: var(--color-surface);
  box-shadow: 0 4px 15px rgb(20 50 38 / 4%);
  span { display: block; color: var(--color-text-secondary); font-size: 0.77rem; font-weight: 650; }
  strong { display: block; margin-top: 2px; color: var(--color-text); font-size: 1.42rem; line-height: 1.2; }
`;

export const GarnishStatIcon = styled.div<{ $tone?: "success" | "warning" }>`
  display: grid;
  flex: 0 0 43px;
  width: 43px;
  height: 43px;
  place-items: center;
  border-radius: 13px;
  background: ${({ $tone }) => $tone === "success" ? "var(--color-success-soft)" : $tone === "warning" ? "var(--color-warning-soft)" : "var(--color-primary-soft)"};
  color: ${({ $tone }) => $tone === "success" ? "var(--color-success)" : $tone === "warning" ? "var(--color-warning)" : "var(--color-primary)"};
`;

export const GarnishTools = styled.div`
  display: grid;
  grid-template-columns: minmax(220px, 1fr) minmax(170px, 220px) auto;
  gap: 11px;
  align-items: center;
  @media (max-width: 760px) { grid-template-columns: 1fr auto; }
  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;

export const GarnishSearchWrap = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  height: 47px;
  padding: 0 14px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface);
  color: var(--color-text-secondary);
  box-shadow: 0 3px 11px rgb(20 50 38 / 3%);
  &:focus-within { border-color: var(--color-primary); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 11%, transparent); }
`;

export const GarnishSearch = styled.input`
  width: 100%;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--color-text);
  &::placeholder { color: var(--color-text-light); }
`;

export const GarnishSelect = styled.select`
  width: 100%;
  height: 47px;
  padding: 0 13px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface);
  color: var(--color-text);
  font-weight: 650;
  outline: none;
  &:focus { border-color: var(--color-primary); }
  @media (max-width: 760px) { grid-column: 1; }
  @media (max-width: 480px) { grid-column: auto; }
`;

export const GarnishViewToggle = styled.div`
  display: flex;
  gap: 3px;
  padding: 3px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface);
  button { display: grid; width: 39px; height: 37px; place-items: center; border: 0; border-radius: 9px; background: transparent; color: var(--color-text-secondary); }
  button[aria-pressed="true"] { background: var(--color-primary); color: var(--color-white); }
  @media (max-width: 760px) { grid-column: 2; grid-row: 1; }
  @media (max-width: 480px) { grid-column: auto; grid-row: auto; justify-self: end; }
`;

export const GarnishFilterTabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding-bottom: 2px;
`;

export const GarnishFilterTab = styled.button<{ $selected: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 37px;
  padding: 0 13px;
  border: 1px solid ${({ $selected }) => $selected ? "var(--color-primary)" : "var(--color-border)"};
  border-radius: 999px;
  background: ${({ $selected }) => $selected ? "var(--color-primary)" : "var(--color-surface)"};
  color: ${({ $selected }) => $selected ? "var(--color-white)" : "var(--color-text-secondary)"};
  font-size: 0.8rem;
  font-weight: 750;
  span { opacity: 0.78; font-size: 0.74rem; }
`;

export const GarnishGrid = styled.div<{ $view: "grid" | "list" }>`
  display: grid;
  grid-template-columns: ${({ $view }) => $view === "grid" ? "repeat(auto-fill, minmax(min(100%, 310px), 1fr))" : "1fr"};
  gap: 14px;
`;

export const GarnishCard = styled.article<{ $inactive?: boolean; $view: "grid" | "list" }>`
  display: flex;
  min-width: 0;
  flex-direction: column;
  gap: 13px;
  padding: 17px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-surface);
  box-shadow: 0 4px 15px rgb(20 50 38 / 4%);
  transition: border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
  ${({ $inactive }) => $inactive && "background: color-mix(in srgb, var(--color-surface-muted) 24%, var(--color-surface));"}
  &:hover { border-color: color-mix(in srgb, var(--color-primary) 35%, var(--color-border)); box-shadow: 0 9px 23px rgb(20 50 38 / 8%); transform: translateY(-1px); }
  ${({ $view }) => $view === "list" && `flex-direction: row; align-items: center; gap: 16px;`}
  ${({ $view }) => $view === "list" && `> div:nth-child(2) { flex: 1; } > div:last-child { min-width: 190px; border: 0; padding: 0; }`}
  @media (max-width: 560px) { padding: 14px; }
`;

export const GarnishCardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`;

export const GarnishGlyph = styled.div`
  display: grid;
  flex: 0 0 52px;
  width: 52px;
  height: 52px;
  place-items: center;
  border-radius: 15px;
  background: color-mix(in srgb, var(--color-success) 13%, var(--color-surface));
  color: var(--color-primary);
`;

export const GarnishCardContent = styled.div`
  min-width: 0;
  .title-row { display: flex; align-items: center; flex-wrap: wrap; gap: 9px; }
  h3 { margin: 0; overflow-wrap: anywhere; font-size: 1rem; letter-spacing: -0.02em; }
  p { margin: 8px 0 10px; font-size: 0.82rem; line-height: 1.45; }
`;

export const GarnishStatus = styled.span<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  background: ${({ $active }) => $active ? "var(--color-success-soft)" : "var(--color-warning-soft)"};
  color: ${({ $active }) => $active ? "var(--color-success)" : "var(--color-warning)"};
  font-size: 0.7rem;
  font-weight: 800;
  &::before { width: 6px; height: 6px; border-radius: 50%; background: currentColor; content: ""; }
`;

export const GarnishCardMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--color-text-secondary);
  font-size: 0.75rem;
  font-weight: 650;
  .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--color-accent); }
`;

export const GarnishCardFooter = styled.div`
  display: flex;
  gap: 9px;
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--color-border);
`;

export const GarnishTextButton = styled.button<{ $tone?: "success" | "warning" }>`
  display: inline-flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 39px;
  padding: 0 10px;
  border: 1px solid ${({ $tone }) => $tone === "warning" ? "var(--color-warning-soft)" : "var(--color-border)"};
  border-radius: 10px;
  background: ${({ $tone }) => $tone === "warning" ? "var(--color-warning-soft)" : $tone === "success" ? "var(--color-success-soft)" : "var(--color-surface)"};
  color: ${({ $tone }) => $tone === "warning" ? "var(--color-warning)" : $tone === "success" ? "var(--color-success)" : "var(--color-primary)"};
  font-size: 0.8rem;
  font-weight: 750;
  &:hover { filter: brightness(0.97); }
`;

export const GarnishActions = styled.div`
  position: relative;
  flex-shrink: 0;
`;

export const GarnishIconButton = styled.button`
  display: grid;
  width: 35px;
  height: 35px;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  color: var(--color-text-secondary);
  &:hover { background: var(--color-surface-muted); color: var(--color-primary); }
`;

export const GarnishMenu = styled.div`
  position: absolute;
  z-index: 30;
  top: calc(100% + 7px);
  right: 0;
  display: flex;
  flex-direction: column;
  width: 174px;
  padding: 6px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface);
  box-shadow: 0 12px 30px rgb(0 0 0 / 13%);
  button { display: flex; align-items: center; gap: 9px; padding: 10px; border: 0; border-radius: 8px; background: transparent; color: var(--color-text); text-align: left; font-size: 0.82rem; cursor: pointer; &:hover { background: var(--color-surface-muted); } }
  button.danger { color: var(--color-danger); }
`;

export const GarnishEmptyState = styled.div`
  display: flex;
  min-height: 230px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 30px 18px;
  border: 1px dashed var(--color-border-strong);
  border-radius: 17px;
  background: color-mix(in srgb, var(--color-surface) 75%, var(--color-background));
  text-align: center;
  > strong { color: var(--color-text); font-size: 0.98rem; }
  p { max-width: 390px; margin: 0; font-size: 0.84rem; }
  button { display: inline-flex; align-items: center; gap: 7px; min-height: 38px; margin-top: 5px; padding: 0 13px; border: 0; border-radius: 9px; background: var(--color-primary); color: var(--color-white); font-weight: 700; }
  .loader { width: 25px; height: 25px; border: 3px solid var(--color-primary-soft); border-top-color: var(--color-primary); border-radius: 50%; animation: spin 0.8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
`;

export const GarnishForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 4px 0;
  label { color: var(--color-text); font-size: 0.86rem; font-weight: 700; }
  input[type="text"] { width: 100%; height: 46px; box-sizing: border-box; margin-top: 7px; padding: 0 13px; border: 1px solid var(--color-border-strong); border-radius: 11px; background: var(--color-surface); color: var(--color-text); outline: none; &:focus { border-color: var(--color-primary); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 12%, transparent); } }
  .status { display: flex; align-items: flex-start; gap: 11px; padding: 13px; border: 1px solid var(--color-border); border-radius: 11px; background: var(--color-surface-muted); input { margin-top: 3px; } span { display: flex; flex-direction: column; gap: 3px; } strong { color: var(--color-text); font-size: 0.82rem; } small { color: var(--color-text-secondary); font-size: 0.75rem; font-weight: 400; } }
`;

export const GarnishSubmit = styled.button`
  min-height: 42px;
  padding: 0 17px;
  border: 0;
  border-radius: 10px;
  background: var(--color-primary);
  color: var(--color-white);
  font-weight: 750;
`;

export const GarnishDangerButton = styled.button`
  min-height: 42px;
  padding: 0 17px;
  border: 1px solid var(--color-danger);
  border-radius: 10px;
  background: var(--color-danger);
  color: var(--color-white);
  font-weight: 750;
`;
