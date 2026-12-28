import styled from "styled-components";

export const GarnishesContainer = styled.section`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  color: var(--color-text);
`;

export const GarnishToolbar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
`;

export const GarnishSearch = styled.input`
  flex: 1 1 260px;
  min-width: 180px;
  height: 46px;
  padding: 0 15px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface);
  color: var(--color-text);
  box-shadow: 0 3px 12px rgb(20 50 38 / 5%);
  outline: none;
  &:focus { border-color: var(--color-primary); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 12%, transparent); }
`;

export const GarnishCreateButton = styled.button`
  display: inline-flex;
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
  cursor: pointer;
  transition: transform 160ms ease, filter 160ms ease;
  &:hover { filter: brightness(1.08); transform: translateY(-1px); }
`;

export const GarnishStats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  @media (max-width: 620px) { grid-template-columns: 1fr; }
`;

export const GarnishStat = styled.div`
  padding: 15px 17px;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-surface);
  box-shadow: 0 4px 16px rgb(20 50 38 / 4%);
  span { display: block; color: var(--color-text-secondary); font-size: 0.78rem; font-weight: 650; }
  strong { display: block; margin-top: 5px; color: var(--color-text); font-size: 1.45rem; }
`;

export const GarnishGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 245px), 1fr));
  gap: 14px;
`;

export const GarnishCard = styled.article<{ $inactive?: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  gap: 13px;
  min-width: 0;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-surface);
  box-shadow: 0 5px 18px rgb(20 50 38 / 5%);
  opacity: ${({ $inactive }) => ($inactive ? 0.68 : 1)};
  transition: transform 160ms ease, box-shadow 160ms ease;
  &:hover { transform: translateY(-2px); box-shadow: 0 10px 24px rgb(20 50 38 / 9%); }
`;

export const GarnishGlyph = styled.div`
  display: grid;
  place-items: center;
  flex: 0 0 46px;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--color-success) 12%, var(--color-surface));
  color: var(--color-primary);
  svg { width: 23px; height: 23px; }
`;

export const GarnishCardContent = styled.div`
  flex: 1;
  min-width: 0;
  strong { display: block; overflow: hidden; color: var(--color-text); font-size: 0.96rem; text-overflow: ellipsis; white-space: nowrap; }
  span { display: inline-flex; align-items: center; gap: 5px; margin-top: 5px; color: var(--color-text-secondary); font-size: 0.76rem; }
`;

export const GarnishActions = styled.div`
  position: relative;
  flex-shrink: 0;
  > button { display: grid; place-items: center; width: 34px; height: 34px; border: 1px solid var(--color-border); border-radius: 10px; background: var(--color-surface); color: var(--color-text-secondary); cursor: pointer; }
`;

export const GarnishMenu = styled.div`
  position: absolute;
  z-index: 20;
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
  button { padding: 10px; border: 0; border-radius: 8px; background: transparent; color: var(--color-text); text-align: left; cursor: pointer; &:hover { background: var(--color-surface-muted); } }
  button.danger { color: var(--color-danger); }
`;

export const GarnishForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding: 4px 0;
  label { color: var(--color-text); font-size: 0.86rem; font-weight: 700; }
  input[type="text"] { width: 100%; height: 46px; box-sizing: border-box; margin-top: 7px; padding: 0 13px; border: 1px solid var(--color-border-strong); border-radius: 11px; background: var(--color-surface); color: var(--color-text); box-shadow: inset 0 1px 2px rgb(20 50 38 / 5%), 0 3px 9px rgb(20 50 38 / 4%); outline: none; &:focus { border-color: var(--color-primary); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 12%, transparent); } }
  .status { display: flex; align-items: center; gap: 10px; padding: 13px; border: 1px solid var(--color-border); border-radius: 11px; background: var(--color-surface-muted); font-size: 0.84rem; }
`;

export const GarnishSubmit = styled.button`
  min-height: 42px;
  padding: 0 17px;
  border: 0;
  border-radius: 10px;
  background: var(--color-primary);
  color: var(--color-white);
  font-weight: 750;
  cursor: pointer;
`;

export const GarnishDangerButton = styled.button`
  min-height: 42px; padding: 0 17px; border: 1px solid var(--color-danger); border-radius: 10px; background: var(--color-danger); color: var(--color-white); font-weight: 750; cursor: pointer;
`;
