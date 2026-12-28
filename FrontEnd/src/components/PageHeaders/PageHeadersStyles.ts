

import styled from "styled-components";

/* CONTENEDOR GENERAL */

export const PageHeaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
`;

/* BARRA SUPERIOR */

export const TopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;

  width: 100%;
  min-height: 56px;
  padding: 0 2px 8px;

  box-sizing: border-box;
  border-bottom: 1px solid var(--color-border);

  gap: 12px;

  @media (max-width: 620px) {
    min-height: 48px;
    padding-bottom: 6px;
    gap: 8px;
  }
`;

/* BREADCRUMB */

export const Breadcrumb = styled.nav`
  display: flex;
  align-items: center;
  min-width: 0;
  gap: 10px;

  button {
    display: grid;
    place-items: center;
    width: 20px;
    height: 26px;
    padding: 0;
    border: none;
    background: transparent;
    color: var(--color-primary);
    cursor: pointer;

    &:hover {
      color: var(--color-accent);
    }
  }

  .establishment-name {
    color: var(--color-text-secondary);
    font-family: var(--font-family-base);
    font-size: var(--font-size-sm);
    font-weight: 500;
    white-space: nowrap;
  }

  @media (max-width: 620px) {
    gap: 7px;

    .establishment-name {
      font-size: var(--font-size-xs);
    }
  }

  @media (max-width: 380px) {
    .establishment-name {
      display: none;
    }
  }
`;

export const BreadcrumbSeparator = styled.span`
  color: var(--color-text-light);
  font-size: var(--font-size-md);
`;

export const CurrentPage = styled.span`
  color: var(--color-text);
  font-family: var(--font-family-heading);
  font-size: var(--font-size-sm);
  font-weight: 750;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

/* CONTROLES DERECHOS */

export const TopBarRight = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex: 0 0 auto;
  gap: 12px;

  @media (max-width: 620px) {
    gap: 7px;
  }
`;

/* NOTIFICACIONES */

export const NotificationButton = styled.button`
  position: relative;
  display: grid;
  place-items: center;

  flex: 0 0 36px;
  width: 36px;
  height: 36px;
  padding: 0;

  border: 0;
  border-left: 1px solid var(--color-border);
  border-radius: 0;

  background: transparent;
  color: var(--color-primary);
  cursor: pointer;

  &:hover {
    color: var(--color-accent);
  }

  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }

  @media (max-width: 620px) {
    flex-basis: 30px;
    width: 30px;
    height: 32px;
  }
`;

export const NotificationDot = styled.span`
  position: absolute;
  top: 3px;
  right: 3px;

  width: 7px;
  height: 7px;

  border: 2px solid var(--color-background);
  border-radius: 50%;
  background: var(--color-danger);
`;

/* PERFIL */

export const UserContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  z-index: 30;
`;

export const UserButton = styled.button`
  display: grid;
  place-items: center;

  width: 36px;
  height: 36px;
  padding: 0;

  border: none;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 3px;
  }

  @media (max-width: 620px) {
    width: 32px;
    height: 32px;
  }
`;

export const ProfileAvatar = styled.div`
  display: grid;
  place-items: center;

  width: 34px;
  height: 34px;

  border: 1px solid var(--color-accent);
  border-radius: 50%;

  background: var(--color-accent);
  color: var(--color-primary-dark);

  font-family: var(--font-family-heading);
  font-size: var(--font-size-sm);
  font-weight: 800;

  @media (max-width: 620px) {
    width: 30px;
    height: 30px;
  }
`;

export const ProfileDropdown = styled.div`
  position: absolute;
  top: calc(100% + 7px);
  right: 0;
  z-index: 100;

  width: 210px;
  padding: 7px;

  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);

  background: var(--color-surface);

  box-shadow: 0 10px 25px
    color-mix(in srgb, var(--color-text) 12%, transparent);

  animation: dropdownAppear var(--transition-normal) both;

  .profile-details {
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 9px;

    border-bottom: 1px solid var(--color-border);

    strong {
      color: var(--color-text);
      font-size: var(--font-size-sm);
    }

    span {
      color: var(--color-text-secondary);
      font-size: var(--font-size-xs);
      text-transform: capitalize;
    }
  }

  @keyframes dropdownAppear {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const DropdownButton = styled.button`
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 38px;
  padding: 8px 10px;
  gap: 9px;

  border: none;
  border-radius: var(--radius-sm);

  background: transparent;
  color: var(--color-danger);

  font-size: var(--font-size-sm);
  font-weight: 600;
  text-align: left;

  cursor: pointer;

  &:hover {
    background: var(--color-danger-soft);
  }
`;

/* HEADER DE CADA PÁGINA */

export const PageHeaderContainer = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;

  width: 100%;
  min-width: 0;

  padding: 14px 0 10px;
  box-sizing: border-box;

  gap: 14px;

  @media (max-width: 768px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
    padding: 12px 0 8px;
  }
`;

export const TitleContainer = styled.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  justify-content: center;
  min-width: 0;

  h2 {
    margin: 0;
    color: var(--color-text);

    font-family: var(--font-family-heading);
    font-size: clamp(1.4rem, 2.2vw, 1.8rem);
    font-weight: 800;

    line-height: 1.15;
    letter-spacing: -0.035em;
  }

  p {
    margin: 4px 0 0;
    color: var(--color-text-secondary);

    font-family: var(--font-family-description);
    font-size: var(--font-size-sm);
    line-height: 1.4;
  }

  @media (max-width: 480px) {
    h2 {
      font-size: 1.3rem;
    }

    p {
      font-size: var(--font-size-xs);
    }
  }
`;

/* ACCIONES */

export const Actions = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;

  flex: 0 0 auto;
  min-width: 0;
  gap: 8px;

  button {
    flex-shrink: 0;
  }

  @media (max-width: 768px) {
    width: 100%;
    flex-wrap: wrap;
    justify-content: flex-start;
  }

  @media (max-width: 480px) {
    gap: 6px;
  }
`;


export const CashStatusHeaderSlot = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;

  flex: 1 1 0;
  min-width: 350px;
  max-width: 350px;

  > div {
    width: 100%;
    min-width: 0;
  }

  @media (max-width: 700px) {
    min-width: 325px;
    max-width: 325px;
  }

  @media (max-width: 620px) {
    display: none;
  }
`;
