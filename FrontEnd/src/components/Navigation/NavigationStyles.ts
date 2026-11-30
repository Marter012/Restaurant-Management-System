import styled from "styled-components";

export const NavigationContainer = styled.nav`
  position: relative;
  width: 100%;
  min-width: 0;
  height: 90%;
  flex-shrink: 0;

  display: flex;
  justify-content: center;
  align-items: center;

  overflow: visible;

  .navigation-links {
    position: relative;

    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 7px;

    width: 90%;
    height: 100%;
    min-height: 100%;

    box-sizing: border-box;

    overflow-y: auto;
    overflow-x: hidden;

    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  
  a,
  button:not(.menu-toggle) {
    position: relative;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;

    flex: 0 0 60px;

    width: 100%;
    min-width: 100%;
    height: 60px;
    min-height: 60px;

    padding: 5px 2px;

    box-sizing: border-box;

    border: 1px solid transparent;
    border-radius: 12px;

    background: transparent;
    color: var(--color-surface-muted);

    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    font-weight: 600;

    text-decoration: none;
    white-space: nowrap;

    cursor: pointer;

    transition:
      background-color 180ms ease,
      color 180ms ease,
      border-color 180ms ease,
      transform 180ms ease;
  }

  
  .navigation-links a svg,
  .navigation-links button:not(.menu-toggle) svg {
    display: block;

    flex: 0 0 23px;

    width: 23px;
    height: 23px;

    font-size: 23px;

    transition:
      color 180ms ease,
      transform 180ms ease;
  }
  
  .navigation-links a > span:not(.notification-badge),
  .navigation-links button:not(.menu-toggle) > span:not(.notification-badge) {
    display: block;
    position: static;

    width: 100%;
    max-width: 100%;

    padding: 0;

    overflow: hidden;

    color: inherit;

    font-size: 9px;
    font-weight: 650;
    line-height: 1.1;

    text-align: center;
    text-overflow: clip;
    white-space: normal;
    overflow-wrap: anywhere;

    pointer-events: none;
  }

  
  .navigation-links a:hover,
  .navigation-links button:not(.menu-toggle):hover {
    background: color-mix(in srgb, var(--color-white) 9%, transparent);

    color: var(--color-white);
  }

  .navigation-links a:hover svg,
  .navigation-links button:not(.menu-toggle):hover svg {
    transform: translateY(-2px);
  }

  
  .navigation-links a:active,
  .navigation-links button:not(.menu-toggle):active {
    transform: scale(0.96);
  }

  
  .navigation-links a.active,
  .navigation-links a[aria-current="page"] {
    border-color: color-mix(in srgb, var(--color-white) 18%, transparent);

    background: color-mix(in srgb, var(--color-white) 13%, transparent);

    color: var(--color-white);

    box-shadow: inset 3px 0 0 var(--color-accent);
  }

  
  .navigation-links a .notification-badge {
    position: absolute;
    top: -3px;
    right: -4px;

    display: grid;
    place-items: center;

    min-width: 19px;
    height: 19px;

    padding: 0 4px;

    border: 2px solid var(--color-primary);
    border-radius: 999px;

    background: var(--color-danger);
    color: var(--color-white);

    font-size: 0.62rem;
    font-weight: 950;
    line-height: 1;

    animation: notification-pop 220ms ease-out;
  }

  @keyframes notification-pop {
    from {
      transform: scale(0.55);
      opacity: 0;
    }

    to {
      transform: scale(1);
      opacity: 1;
    }
  }

  
  a:focus-visible,
  button:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 3px;
  }

  
  .menu-toggle {
    display: none;

    align-items: center;
    justify-content: center;

    width: 42px;
    height: 42px;

    padding: 0;

    border: 1px solid var(--color-border);
    border-radius: 10px;

    background: var(--color-primary);
    color: var(--color-white);

    font-size: 18px;

    cursor: pointer;
  }

  
  @media (max-width: 620px) {
    position: static;
    width: auto;
    max-height: none;
    overflow: visible;

    .menu-toggle {
      display: flex;
      flex: 0 0 42px;
    }

    .navigation-links {
      position: fixed;

      top: 72px;
      right: 12px;

      z-index: 1500;

      display: flex;
      flex-direction: column;
      align-items: stretch;

      width: min(290px, calc(100vw - 24px));
      max-height: calc(100dvh - 88px);

      padding: 9px;
      gap: 5px;

      box-sizing: border-box;

      overflow-y: auto;
      overflow-x: hidden;

      border: 1px solid var(--color-border);
      border-radius: 13px;

      background: var(--color-surface);

      box-shadow: 0 16px 40px
        color-mix(in srgb, var(--color-text) 12%, transparent);

      opacity: 0;
      visibility: hidden;
      pointer-events: none;

      transform: translateY(-6px);

      transition:
        opacity 180ms ease,
        transform 180ms ease,
        visibility 180ms ease;
    }

    .navigation-links.open {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;

      transform: translateY(0);
    }

    .navigation-links a,
    .navigation-links button:not(.menu-toggle) {
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: flex-start;

      gap: 12px;

      flex: 0 0 44px;

      width: 100%;
      min-height: 44px;
      height: 44px;

      padding: 0 12px;

      color: var(--color-text);
    }

    .navigation-links a > span:not(.notification-badge),
    .navigation-links button:not(.menu-toggle) > span:not(.notification-badge) {
      display: inline-block;
      position: static;

      width: auto;
      max-width: none;

      padding: 0;

      overflow: visible;

      color: inherit;

      font-size: var(--font-size-sm);
      line-height: 1.2;

      text-align: left;
      white-space: nowrap;
      overflow-wrap: normal;
    }

    .navigation-links a svg,
    .navigation-links button:not(.menu-toggle) svg {
      flex: 0 0 22px;
      width: 22px;
      height: 22px;
    }

    .navigation-links a:hover,
    .navigation-links button:not(.menu-toggle):hover {
      background: var(--color-surface-muted);
      color: var(--color-primary);
    }

    .navigation-links a.active,
    .navigation-links a[aria-current="page"] {
      border-color: transparent;

      background: var(--color-primary-soft);
      color: var(--color-primary);

      box-shadow: inset 3px 0 0 var(--color-primary);
    }
  }

  @media (max-width: 380px) {
    .menu-toggle {
      width: 38px;
      height: 38px;
      flex-basis: 38px;
    }
  }

  
  .navigation-links .logout-button {
    display: none !important;
  }

  @media (max-width: 620px) {
    .navigation-links.open .logout-button {
      display: flex !important;
      align-items: center;
      justify-content: flex-start;
      gap: 12px;

      width: 100%;
      min-height: 46px;
      height: 46px;
      flex: 0 0 46px;

      margin-top: 12px;
      padding: 0 12px;

      border: 1px solid var(--color-danger-soft);
      border-radius: 10px;

      background: var(--color-danger-soft);
      color: var(--color-danger);

      font-size: 14px;
      font-weight: 700;

      cursor: pointer;

      &:hover {
        background: var(--color-danger-soft);
        border-color: var(--color-danger);
      }

      svg {
        width: 19px;
        height: 19px;
        flex-shrink: 0;
      }
    }
  }

  
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
  }
`;

export const PrintButton = styled.button`
  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  height: 100%;
  padding: 0 16px;

  flex-shrink: 0;

  border: 1px solid transparent;
  border-radius: var(--radius-md);

  background: transparent;
  color: var(--color-surface-muted);

  font-family: var(--font-family-base);
  font-size: var(--font-size-sm);
  font-weight: 600;

  white-space: nowrap;
  cursor: pointer;

  transition:
    background-color var(--transition-normal),
    color var(--transition-normal),
    border-color var(--transition-normal);

  &:hover {
    border-color: var(--color-border);
    background: var(--color-primary);
    color: var(--color-white);
  }

  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }

  span {
    font-size: inherit;
    font-weight: inherit;
  }

  @media (max-width: 1300px) {
    justify-content: flex-start;
    width: 100%;
    height: 46px;
    padding: 0 12px;
  }

  @media (min-width: 621px) and (max-width: 1024px) {
    justify-content: center;
    width: 50px;
    min-width: 50px;
    height: 48px;
    padding: 0;

    span {
      display: none;
    }
  }

  @media (max-width: 400px) {
    height: 44px;
    padding: 0 10px;
  }
`;

export const PrintIndicator = styled.span<{
  $online: boolean;
}>`
  display: inline-block;

  flex: 0 0 8px;

  width: 8px;
  height: 8px;

  border-radius: 50%;

  background-color: ${({ $online }) =>
    $online ? "var(--color-success)" : "var(--color-danger)"};

  box-shadow: 0 0 0 3px
    ${({ $online }) =>
      $online ? "var(--color-success-soft)" : "var(--color-danger-soft)"};

  pointer-events: none;
`;
