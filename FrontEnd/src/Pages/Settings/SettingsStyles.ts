import styled from "styled-components";

export const SettingsTabs = styled.div`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
  width: min(100%, 1180px);
  margin: 0 auto 18px;
  padding: 7px;
  border: 1px solid var(--color-border);
  border-radius: 17px;
  background: var(--color-surface);
  box-shadow: 0 8px 24px var(--color-text);
  @media (max-width: 850px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  @media (max-width: 560px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
    padding: 6px;
  }
`;

export const SettingsTab = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-width: 0;
  min-height: 54px;
  padding: 9px 12px;
  border: 1px solid
    ${({ $active }) =>
      $active
        ? "var(--color-primary)"
        : "rgb(from var(--color-surface) r g b / 0)"};
  border-radius: 12px;
  background: ${({ $active }) =>
    $active
      ? "var(--color-primary)"
      : "rgb(from var(--color-surface) r g b / 0)"};
  color: ${({ $active }) =>
    $active ? "var(--color-white)" : "var(--color-text-secondary)"};
  font: inherit;
  font-size: 0.82rem;
  font-weight: 800;
  cursor: pointer;
  transition:
    background 0.18s ease,
    color 0.18s ease,
    border-color 0.18s ease,
    transform 0.18s ease;
  svg {
    flex: 0 0 auto;
    font-size: 1.2rem;
  }
  &:hover {
    background: ${({ $active }) =>
      $active ? "var(--color-primary-hover)" : "var(--color-surface-hover)"};
    transform: translateY(-1px);
  }
  &:focus-visible {
    outline: 3px solid var(--color-primary-soft);
    outline-offset: 2px;
  }
  @media (max-width: 560px) {
    min-height: 48px;
    gap: 7px;
    font-size: 0.76rem;
    padding: 8px;
  }
`;

export const SettingsPanel = styled.section`
  width: min(100%, 1180px);
  min-width: 0;
  margin: 0 auto;
  padding: clamp(15px, 2.3vw, 26px);
  @media (max-width: 700px) {
    border-radius: 15px;
  }
`;
