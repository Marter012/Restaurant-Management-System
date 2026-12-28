import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const NavBarContainer = styled.aside<{ $collapsed: boolean }>`
  position: fixed;
  top: 16px;
  bottom: 16px;
  left: 16px;
  z-index: 1000;

  display: flex;
  flex-direction: column;

  width: ${({ $collapsed }) => ($collapsed ? "84px" : "288px")};
  height: calc(100dvh - 32px);

  flex-shrink: 0;
  box-sizing: border-box;

  background: linear-gradient(165deg, #183A30 0%, #0D261F 100%);

  border: 1px solid rgba(185, 217, 138, 0.15);
  border-radius: 24px;

  box-shadow: 0 24px 48px rgb(13 38 31 / 35%);

  overflow: hidden;

  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
`;

export const TopBar = styled.header<{ $collapsed: boolean }>`
  position: relative;

  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) =>
    $collapsed ? "center" : "space-between"};

  width: 100%;
  height: 102px;
  min-height: 102px;

  padding: ${({ $collapsed }) =>
    $collapsed ? "12px 8px" : "18px 16px"};

  box-sizing: border-box;
  flex-shrink: 0;

  border-bottom: 1px solid rgba(255, 255, 255, 0.08);

  ${({ $collapsed }) =>
    $collapsed &&
    `
      ${BrandArea} {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
      }

      ${CollapseButton} {
        position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        z-index: 5;
      }
    `}
`;

export const CollapseButton = styled.button`
  position: relative;
  z-index: 5;

  width: 44px;
  height: 44px;

  flex-shrink: 0;

  display: grid;
  place-items: center;

  padding: 0;

  border-radius: 13px;

  background: rgba(24, 58, 48, 0.72);
  backdrop-filter: blur(3px);

  border: 1px solid rgba(185, 217, 138, 0.25);

  color: #FFFFFF;

  cursor: pointer;

  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;

  &:hover {
    background: #B9D98A;
    color: #122820;
    border-color: #B9D98A;
  }

  &:focus-visible {
    outline: 2px solid #B9D98A;
    outline-offset: 3px;
  }
`;

export const BrandArea = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  gap: 12px;
  min-width: 0;
`;

export const LogoBox = styled.div`
  width: 44px;
  height: 44px;

  flex-shrink: 0;

  border-radius: 14px;

  background: linear-gradient(135deg, #B9D98A 0%, #87B352 100%);

  display: grid;
  place-items: center;

  font-weight: 900;
  font-size: 18px;

  color: #122820;
`;

export const BrandText = styled.div`
  display: flex;
  flex-direction: column;

  white-space: nowrap;

  strong {
    color: #FFFFFF;
    font-size: 15px;
    font-weight: 800;
  }

  span {
    color: #B9D98A;
    font-size: 11px;
    font-weight: 600;
  }
`;


export const SidebarScroll = styled.div<{ $collapsed: boolean }>`
  flex: 1;

  min-height: 0;
  min-width: 0;
  width: 100%;

  box-sizing: border-box;

  overflow-y: auto;
  overflow-x: hidden;

  overscroll-behavior-y: contain;

  padding: ${({ $collapsed }) =>
    $collapsed ? "18px 10px" : "16px 12px"};

  display: flex;
  flex-direction: column;

  gap: 20px;

  &::-webkit-scrollbar {
    width: 0;
  }

  scrollbar-width: none;
`;

export const NavSection = styled.div`
  display: flex;
  flex-direction: column;

  align-items: stretch;

  width: 100%;
  min-width: 0;

  gap: 7px;
`;

export const SectionLabel = styled.p<{ $collapsed: boolean }>`
  width: 100%;

  box-sizing: border-box;

  color: #B9D98A;

  font-size: 10px;
  font-weight: 800;

  text-transform: uppercase;
  letter-spacing: 0.1em;

  margin: 10px 0 8px 10px;

  opacity: ${({ $collapsed }) => ($collapsed ? 0 : 0.75)};

  white-space: nowrap;
  overflow: hidden;

  transition: opacity 0.2s ease;

  ${({ $collapsed }) =>
    $collapsed &&
    `
      display: none;
    `}
`;

export const NavItem = styled(NavLink)<{
  $collapsed: boolean;
  $iconColor: string;
}>`
  position: relative;

  display: flex;
  align-items: center;

  justify-content: ${({ $collapsed }) =>
    $collapsed ? "center" : "flex-start"};

  gap: 14px;

  width: 100%;
  min-width: 0;
  min-height: 54px;

  padding: ${({ $collapsed }) =>
    $collapsed ? "0" : "0 14px"};

  box-sizing: border-box;

  border: 1px solid transparent;
  border-radius: 14px;

  color: rgba(255, 255, 255, 0.75);

  text-decoration: none;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #FFFFFF;
  }

  &.active {
    background: linear-gradient(
      135deg,
      rgba(185, 217, 138, 0.25) 0%,
      rgba(135, 179, 82, 0.2) 100%
    );

    border-color: rgba(185, 217, 138, 0.35);

    color: #FFFFFF;

    font-weight: 750;

    box-shadow: 0 4px 16px rgb(185 217 138 / 10%);
  }

  svg {
    display: block;

    width: 25px;
    height: 25px;

    min-width: 25px;

    flex-shrink: 0;

    color: ${({ $iconColor }) => $iconColor};
  }

  ${({ $collapsed }) =>
    $collapsed &&
    `
      padding-left: 0;
      padding-right: 0;
      gap: 0;

      > span:not(.notification-badge) {
        display: none;
      }

      > svg {
        margin: 0 auto;
      }

      .notification-badge {
        position: absolute;
        top: 3px;
        right: 3px;
        margin: 0;
      }
    `}
`;

export const NavItemLabel = styled.span<{ $collapsed: boolean }>`
  display: ${({ $collapsed }) => ($collapsed ? "none" : "block")};

  min-width: 0;
  overflow: hidden;
  white-space: nowrap;

  font-size: 14px;
  font-weight: 600;
`;

export const NotificationBadge = styled.span<{
  $collapsed: boolean;
}>`
  position: ${({ $collapsed }) =>
    $collapsed ? "absolute" : "static"};

  top: 5px;
  right: 5px;

  margin-left: ${({ $collapsed }) =>
    $collapsed ? "0" : "auto"};

  display: inline-grid;
  place-items: center;

  min-width: 20px;
  height: 20px;

  padding: 0 5px;

  border-radius: 999px;

  background: #E5484D;
  color: #FFFFFF;

  font-size: 10px;
  font-weight: 800;

  box-sizing: border-box;
`;

export const SidebarFooter = styled.div<{
  $collapsed: boolean;
}>`
  flex-shrink: 0;

  width: 100%;

  box-sizing: border-box;

  padding: ${({ $collapsed }) =>
    $collapsed ? "12px 10px" : "16px 12px"};

  border-top: 1px solid rgba(255, 255, 255, 0.08);

  background: rgba(13, 38, 31, 0.6);

  display: flex;
  flex-direction: column;

  gap: 10px;
`;

export const UserBox = styled.div<{ $collapsed: boolean }>`
  display: flex;
  align-items: center;

  justify-content: ${({ $collapsed }) =>
    $collapsed ? "center" : "flex-start"};

  gap: 12px;

  width: 100%;

  min-height: ${({ $collapsed }) =>
    $collapsed ? "58px" : "64px"};

  padding: ${({ $collapsed }) =>
    $collapsed ? "8px 0" : "10px"};

  border-radius: 14px;

  background: rgba(255, 255, 255, 0.05);

  border: 1px solid rgba(255, 255, 255, 0.08);

  overflow: hidden;

  box-sizing: border-box;

  svg {
    flex-shrink: 0;
  }

  ${({ $collapsed }) =>
    $collapsed &&
    `
      background: transparent;
      border-color: transparent;
    `}
`;

export const UserCopy = styled.div`
  display: flex;
  flex-direction: column;

  min-width: 0;

  strong {
    color: #FFFFFF;
    font-size: 13px;
    font-weight: 750;
    white-space: nowrap;
  }

  small {
    color: #B9D98A;
    font-size: 11px;
    white-space: nowrap;
  }
`;

export const LogoutButton = styled.button<{
  $collapsed: boolean;
}>`
  width: 100%;
  min-height: 50px;

  display: flex;
  align-items: center;
  justify-content: center;

  gap: 10px;

  padding: ${({ $collapsed }) =>
    $collapsed ? "0" : "11px"};

  box-sizing: border-box;

  border-radius: 13px;

  background: rgba(229, 72, 77, 0.1);

  border: 1px solid rgba(229, 72, 77, 0.3);

  color: #FF8588;

  font-weight: 700;
  font-size: 13px;

  cursor: pointer;

  transition: all 0.2s ease;

  &:hover {
    background: #E5484D;
    color: #FFFFFF;
    border-color: #E5484D;
  }

  svg {
    flex-shrink: 0;
  }

  span {
    white-space: nowrap;
  }
`;