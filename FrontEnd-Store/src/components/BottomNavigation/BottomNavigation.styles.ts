import styled from "styled-components";

export const Bar = styled.nav<{ $hasCart: boolean }>`
  position: fixed;
  z-index: 30;
  left: 50%;
  bottom: max(12px, env(safe-area-inset-bottom));
  transform: translateX(-50%);
  width: min(460px, calc(100% - 26px));
  display: grid;
  grid-template-columns: ${p => p.$hasCart ? "repeat(5, 1fr)" : "repeat(4, 1fr)"};
  padding: 7px;
  border: 1px solid var(--literal-33bab357);
  border-radius: 14px;
  background: var(--literal-6aaa006d)efaed;
  backdrop-filter: blur(20px);
  box-shadow: 0 16px 42px var(--literal-d38cba74);
`;

export const Item = styled.button`
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 4px;
  min-height: 55px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: var(--literal-cc754e85);
  font-size: 1.12rem;
  transition: background .18s, color .18s;
  &:hover { background: var(--literal-6d38acdb); color: var(--app-primary); }
  &.active { background: var(--app-primary); color: var(--literal-6aaa006d); }
  span { font-size: .61rem; font-weight: 850; letter-spacing: .01em; }
`;
