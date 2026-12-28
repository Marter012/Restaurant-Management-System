import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  HouseIcon,
  PackageIcon,
  TagIcon,
  ShoppingCartIcon,
  GlobeIcon,
  ForkKnifeIcon,
  ClipboardTextIcon,
  CashRegisterIcon,
  StorefrontIcon,
  GearIcon,
  ListIcon,
  ReceiptIcon,
  BellRingingIcon,
  SignOutIcon,
  UserCircleIcon,
} from "@phosphor-icons/react";

import { logout } from "../../services/authService.ts";

import {
  NavBarContainer,
  TopBar,
  BrandArea,
  LogoBox,
  BrandText,
  CollapseButton,
  SidebarScroll,
  NavSection,
  SectionLabel,
  NavItem,
  SidebarFooter,
  UserBox,
  UserCopy,
  LogoutButton,
} from "./NavBarStyles";

import type { RootState } from "../../store/store.ts";

const ONLINE_NOTIFICATION_KEY = "boutique-online-order-notifications";
const ORDER_NOTIFICATION_KEY = "boutique-online-comanda-notifications";

const NavBar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navigate = useNavigate();

  const cashRegisters = useSelector(
    (state: RootState) => state.cashRegister.cashRegister
  );

  const hasOpenCashRegister = cashRegisters.some(
    (c) => c.status_cash_register === "open"
  );

  const [onlineNotifications] = useState(() => {
    const stored = Number(localStorage.getItem(ONLINE_NOTIFICATION_KEY) || 0);
    return Number.isFinite(stored) ? Math.max(0, stored) : 0;
  });

  const [orderNotifications] = useState(() => {
    const stored = Number(localStorage.getItem(ORDER_NOTIFICATION_KEY) || 0);
    return Number.isFinite(stored) ? Math.max(0, stored) : 0;
  });

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--sidebar-width",
      isCollapsed ? "116px" : "320px"
    );
  }, [isCollapsed]);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <NavBarContainer $collapsed={isCollapsed}>
      <TopBar $collapsed={isCollapsed}>
        <BrandArea>
          <LogoBox>BS</LogoBox>

          {!isCollapsed && (
            <BrandText>
              <strong>Boutique Sabores</strong>
              <span>Panel Admin</span>
            </BrandText>
          )}
        </BrandArea>

        <CollapseButton
          onClick={() => setIsCollapsed((previous) => !previous)}
          aria-label="Colapsar menú"
          title={isCollapsed ? "Expandir menú" : "Colapsar menú"}
        >
          <ListIcon size={20} weight="bold" />
        </CollapseButton>
      </TopBar>

      <SidebarScroll $collapsed={isCollapsed}>
        <NavSection>
          <SectionLabel $collapsed={isCollapsed}>
            Operación
          </SectionLabel>

          <NavItem
            to="/"
            end
            $collapsed={isCollapsed}
            $iconColor="#B9D98A"
          >
            <HouseIcon />
            <span>Inicio</span>
          </NavItem>

          <NavItem
            to="/products"
            $collapsed={isCollapsed}
            $iconColor="#82C8F0"
          >
            <PackageIcon />
            <span>Productos</span>
          </NavItem>

          <NavItem
            to="/garnishes"
            $collapsed={isCollapsed}
            $iconColor="#E9B878"
          >
            <ForkKnifeIcon />
            <span>Guarniciones</span>
          </NavItem>

          <NavItem
            to="/promotions"
            $collapsed={isCollapsed}
            $iconColor="#D9A0F0"
          >
            <TagIcon />
            <span>Ofertas</span>
          </NavItem>

          {hasOpenCashRegister && (
            <NavItem
              to="/orders/new"
              $collapsed={isCollapsed}
              $iconColor="#8ED6B1"
            >
              <ShoppingCartIcon />
              <span>Pedidos físicos</span>
            </NavItem>
          )}

          {hasOpenCashRegister && (
            <NavItem
              to="/orders/online-orders"
              $collapsed={isCollapsed}
              $iconColor="#7FC9F5"
            >
              <GlobeIcon />
              <span>Pedidos online</span>

              {onlineNotifications > 0 && (
                <span className="notification-badge">
                  {onlineNotifications}
                </span>
              )}
            </NavItem>
          )}

          <NavItem
            to="/orders"
            $collapsed={isCollapsed}
            $iconColor="#F0C878"
          >
            <ClipboardTextIcon />
            <span>Comandas</span>

            {orderNotifications > 0 && (
              <span className="notification-badge">
                {orderNotifications}
              </span>
            )}
          </NavItem>

          <NavItem
            to="/cashRegister"
            $collapsed={isCollapsed}
            $iconColor="#8ED6B1"
          >
            <CashRegisterIcon />
            <span>Caja</span>
          </NavItem>

          <NavItem
            to="/invoicing"
            $collapsed={isCollapsed}
            $iconColor="#B9C8F5"
          >
            <ReceiptIcon />
            <span>Facturación</span>
          </NavItem>

          <NavItem
            to="/store"
            $collapsed={isCollapsed}
            $iconColor="#E8A7B8"
          >
            <StorefrontIcon />
            <span>Tienda online</span>
          </NavItem>

          <NavItem
            to="/notifications"
            $collapsed={isCollapsed}
            $iconColor="#F0C878"
          >
            <BellRingingIcon />
            <span>Notificaciones</span>
          </NavItem>
        </NavSection>

        <NavSection>
          <SectionLabel $collapsed={isCollapsed}>
            Administración
          </SectionLabel>

          <NavItem
            to="/settings"
            $collapsed={isCollapsed}
            $iconColor="#B9D98A"
          >
            <GearIcon />
            <span>Configuración</span>
          </NavItem>
        </NavSection>
      </SidebarScroll>

      <SidebarFooter $collapsed={isCollapsed}>
        <UserBox $collapsed={isCollapsed}>
          <UserCircleIcon
            size={32}
            weight="duotone"
            color="var(--color-primary)"
          />

          {!isCollapsed && (
            <UserCopy>
              <strong>Usuario activo</strong>
              <small>Admin</small>
            </UserCopy>
          )}
        </UserBox>

        <LogoutButton
          $collapsed={isCollapsed}
          onClick={handleLogout}
          title="Cerrar sesión"
        >
          <SignOutIcon size={18} />

          {!isCollapsed && <span>Cerrar sesión</span>}
        </LogoutButton>
      </SidebarFooter>
    </NavBarContainer>
  );
};

export default NavBar;