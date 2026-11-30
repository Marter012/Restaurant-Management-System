import styled from "styled-components";

export const NavBarContainer = styled.header`
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 1000;

  width: 76px;
  height: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;

  box-sizing: border-box;
  overflow: hidden;

  background: linear-gradient(
    180deg,
    var(--color-primary) 0%,
    var(--color-primary-hover) 100%
  );

  color: var(--color-white);

  border-right: 1px solid
    color-mix(in srgb, var(--color-white) 12%, transparent);

  box-shadow: 5px 0 24px
    color-mix(in srgb, var(--color-text) 13%, transparent);

  
  &::before {
    content: "";
    position: absolute;
    top: -90px;
    left: -65px;

    width: 190px;
    height: 190px;

    border-radius: 50%;

    background: radial-gradient(
      circle,
      color-mix(in srgb, var(--color-accent) 22%, transparent) 0%,
      transparent 70%
    );

    pointer-events: none;
  }

  
  > * {
    position: relative;
    z-index: 1;
  }

  > :nth-child(1) {
    width: 100%;
    flex: 0 0 auto;
    justify-content: center;
  }

  > :nth-child(3) {
    width: 100%;
    min-width: 0;
    flex: 0 0 auto;
  }

  @media (min-width: 621px) {
    width: 76px;
    align-items: center;

    > :nth-child(1) {
      width: 100%;
      justify-content: center;
    }

    > :nth-child(3) {
      width: 100%;
    }
  }

  @media (max-width: 620px) {
    inset: 0 0 auto 0;

    width: 100%;
    height: auto;
    min-height: 0;

    padding: 11px 15px;

    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;

    column-gap: 10px;
    row-gap: 10px;

    border-right: 0;
    border-bottom: 1px solid
      color-mix(in srgb, var(--color-white) 12%, transparent);

    box-shadow: 0 5px 18px
      color-mix(in srgb, var(--color-text) 12%, transparent);

    > :nth-child(1) {
      order: 1;
      width: auto;
      min-width: 0;
      flex: 1 1 0;
    }

    > :nth-child(3) {
      order: 2;
      width: auto;
      min-width: 44px;
      flex: 0 0 auto;
      margin-left: auto;
    }

    > :nth-child(2) {
      order: 3;
      display: block;
      width: 100%;
      min-width: 0;
      max-width: 100%;
      margin: 0;
      flex: 1 0 100%;
    }

    > :nth-child(2) > div {
      width: 100%;
    }
  }

  @media (max-width: 380px) {
    padding: 9px 10px;
    column-gap: 6px;
    row-gap: 8px;
  }
`;

export const CashStatusSidebarSlot = styled.div`
  display: none;
  width: 100%;
  min-width: 0;
  flex: 0 0 auto;

  @media (max-width: 620px) {
    display: block;
  }
`;