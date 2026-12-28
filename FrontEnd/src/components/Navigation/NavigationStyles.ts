import styled from "styled-components";

export const NavigationContainer = styled.nav`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  width: 100%;
  min-height: 0;
  overflow: hidden;

  .menu-toggle { display: none; }
  .navigation-panel { display: flex; flex: 1 1 auto; flex-direction: column; min-height: 0; }
  .navigation-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; overflow-x: hidden; scrollbar-width: thin; scrollbar-color: var(--color-sidebar-scroll) transparent; }
  .navigation-scroll::-webkit-scrollbar { width: 5px; }
  .navigation-scroll::-webkit-scrollbar-thumb { border-radius: 8px; background: var(--color-sidebar-scroll); }

  .navigation-heading {
    margin: 14px 0 12px 12px;
    color: var(--color-sidebar-muted);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: .055em;
    line-height: 1.3;
    text-transform: uppercase;
  }
  .administration-heading { margin-top: 20px; padding-top: 19px; border-top: 1px solid var(--color-sidebar-border-strong); }
  .navigation-links { display: flex; flex-direction: column; gap: 3px; }
  .navigation-links a {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
    min-height: 48px;
    padding: 0 15px;
    box-sizing: border-box;
    border: 1px solid transparent;
    border-radius: 13px;
    color: var(--color-sidebar-text);
    font-size: 15px;
    font-weight: 550;
    line-height: 1.25;
    text-decoration: none;
    transition: background var(--transition-fast), color var(--transition-fast), transform var(--transition-fast);
  }
  .navigation-links a svg { flex: 0 0 25px; color: var(--color-sidebar-icon); }
  .navigation-links a > span:not(.notification-badge) { min-width: 0; }
  .navigation-links a:hover { background: var(--color-sidebar-hover); color: var(--color-white); }
  .navigation-links a:hover svg { color: var(--color-accent); }
  .navigation-links a:active { transform: scale(.985); }
  .navigation-links a.active, .navigation-links a[aria-current="page"] {
    border-color: transparent;
    background: var(--color-sidebar-active);
    color: var(--color-white);
    font-weight: 750;
  }
  .navigation-links a.active svg, .navigation-links a[aria-current="page"] svg { color: var(--color-accent); }
  .notification-badge {
    display: inline-grid;
    place-items: center;
    flex: 0 0 auto;
    min-width: 22px;
    height: 22px;
    margin-left: auto;
    padding: 0 6px;
    border-radius: 999px;
    background: var(--color-danger);
    color: var(--color-white);
    font-size: 12px;
    font-weight: 800;
    line-height: 1;
  }

  .navigation-footer { flex: 0 0 auto; padding-top: 14px; }
  .cash-status-card { margin: 0 5px 16px; padding: 10px; border: 1px solid var(--color-sidebar-border-strong); border-radius: 14px; background: var(--color-sidebar-card); }
  .cash-status-card [data-view-mode="desktop"] { color: var(--color-sidebar-text); }
  .cash-status-card [data-view-mode="desktop"] > div[role="button"] {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "status shift";
    align-items: center;
    gap: 8px;
    padding: 5px;
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    cursor: default;
  }
  .cash-status-card [data-view-mode="desktop"] > div[role="button"] > div:first-child { display: none; }
  .cash-status-card [data-view-mode="desktop"] > div[role="button"] > div:last-child { grid-area: status; }
  .cash-status-card [data-view-mode="desktop"] > div[role="button"] > div:nth-child(2) { grid-area: shift; }
  .cash-status-card [data-view-mode="desktop"] > div[role="button"] > div:nth-child(2) {
    width: auto;
    border-color: var(--color-sidebar-border-strong);
    background: rgb(255 255 255 / 5%);
  }
  .cash-status-card [data-view-mode="desktop"] > div[role="button"] > div:nth-child(2) button {
    color: var(--color-sidebar-muted);
  }
  .cash-status-card [data-view-mode="desktop"] > div[role="button"] > div:nth-child(2) button[aria-pressed="true"] {
    border-color: var(--color-accent);
    background: var(--color-accent);
    color: var(--color-primary-deep);
  }
  .cash-status-card [data-view-mode="desktop"] > div[role="button"] > div:last-child {
    border-color: var(--color-sidebar-border-strong);
    background: rgb(255 255 255 / 5%);
  }
  .cash-status-card [data-view-mode="desktop"] > div[role="button"] > div:last-child strong,
  .cash-status-card [data-view-mode="desktop"] > div[role="button"] > div:last-child .cash-icon { color: var(--color-accent); }

  .user-card { padding: 14px 12px 4px; border-radius: 14px; background: var(--color-sidebar-card); }
  .user-summary { display: flex; align-items: center; gap: 12px; min-width: 0; padding: 0 5px 13px; }
  .user-avatar { display: grid; place-items: center; flex: 0 0 48px; width: 48px; height: 48px; border-radius: 50%; background: var(--color-sidebar-avatar); color: var(--color-white); }
  .user-copy { display: flex; flex-direction: column; min-width: 0; gap: 4px; }
  .user-copy strong { overflow: hidden; color: var(--color-sidebar-text); font-size: 14px; font-weight: 800; text-overflow: ellipsis; white-space: nowrap; }
  .user-copy small { color: var(--color-sidebar-muted); font-size: 12px; }
  .logout-button {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-height: 52px;
    padding: 0 7px;
    border: 0;
    border-top: 1px solid var(--color-sidebar-border);
    border-radius: 0;
    background: transparent;
    color: var(--color-sidebar-text);
    font-size: 14px;
    font-weight: 600;
    text-align: left;
    cursor: pointer;
  }
  .logout-button:hover { color: var(--color-accent); }

  a:focus-visible, button:focus-visible { outline: 2px solid var(--color-accent); outline-offset: 3px; }

  @media (max-width: 760px) {
    width: auto;
    flex: 0 0 auto;
    overflow: visible;
    .menu-toggle {
      display: grid;
      place-items: center;
      flex: 0 0 44px;
      width: 44px;
      height: 44px;
      padding: 0;
      border: 1px solid var(--color-sidebar-border-strong);
      border-radius: 11px;
      background: var(--color-sidebar-card);
      color: var(--color-sidebar-text);
    }
    .navigation-panel {
      position: fixed;
      top: 76px;
      right: 0;
      bottom: 0;
      z-index: 1500;
      display: flex;
      width: min(340px, calc(100vw - 24px));
      padding: 14px 16px 16px;
      box-sizing: border-box;
      background: var(--color-primary-hover);
      box-shadow: -12px 18px 32px rgb(0 0 0 / 22%);
      transform: translateX(105%);
      visibility: hidden;
      transition: transform var(--transition-normal), visibility var(--transition-normal);
    }
    .navigation-panel.open { transform: translateX(0); visibility: visible; }
    .navigation-heading { margin-top: 8px; }
    .navigation-links a { min-height: 46px; }
    .navigation-footer { padding-top: 10px; }
  }

  @media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition-duration: .01ms !important; } }
`;
