import styled from "styled-components";

export const BrandContainer = styled.div`
  flex: 0 0 auto;
  width: 100%;
  min-width: 0;
  margin-bottom: 24px;

  .brand-heading {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
    margin: 0 0 26px 8px;
  }

  .brand-logo {
    display: grid;
    place-items: center;
    flex: 0 0 58px;
    width: 58px;
    height: 58px;
    overflow: hidden;
    border-radius: 15px;
    background: var(--color-accent);
    color: var(--color-primary-deep);
    font-family: var(--font-family-heading);
    font-size: 25px;
    font-weight: 900;
    letter-spacing: -0.07em;
    box-shadow: 0 5px 16px rgb(0 0 0 / 12%);

    img { width: 100%; height: 100%; object-fit: contain; border-radius: inherit; }
  }

  .brand-info { display: flex; flex-direction: column; min-width: 0; gap: 4px; }
  .brand-info h2 {
    margin: 0;
    color: var(--color-sidebar-text);
    font-family: var(--font-family-heading);
    font-size: 20px;
    font-weight: 800;
    letter-spacing: -0.045em;
    line-height: 1.15;
    overflow-wrap: anywhere;
  }
  .brand-info span { color: var(--color-sidebar-muted); font-size: 13px; line-height: 1.3; }

  .store-switcher {
    display: flex;
    align-items: center;
    gap: 13px;
    width: 100%;
    min-height: 76px;
    padding: 12px 15px;
    border: 1px solid var(--color-sidebar-border-strong);
    border-radius: 14px;
    background: rgb(255 255 255 / 3%);
    color: var(--color-sidebar-text);
    text-align: left;
  }
  .store-icon {
    display: grid;
    place-items: center;
    flex: 0 0 48px;
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: rgb(185 217 138 / 12%);
    color: var(--color-accent);
  }
  .store-copy { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
  .store-copy strong { overflow: hidden; color: var(--color-sidebar-text); font-size: 15px; font-weight: 750; text-overflow: ellipsis; white-space: nowrap; }
  .store-copy span { display: flex; align-items: center; gap: 7px; color: var(--color-sidebar-muted); font-size: 13px; }
  .store-dot { width: 9px; height: 9px; border-radius: 50%; background: var(--color-success); box-shadow: 0 0 0 3px rgb(83 194 105 / 13%); }

  @media (max-width: 760px) {
    width: auto;
    flex: 1 1 auto;
    margin: 0;
    .brand-heading { margin: 0; gap: 10px; }
    .brand-logo { flex-basis: 44px; width: 44px; height: 44px; border-radius: 11px; font-size: 20px; }
    .brand-info h2 { font-size: 15px; }
    .brand-info span { font-size: 11px; }
    .store-switcher { display: none; }
  }
`;
