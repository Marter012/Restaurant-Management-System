import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  HouseIcon,
  PackageIcon,
  TagIcon,
  ShoppingCartIcon,
  GlobeIcon,
  ClipboardTextIcon,
  CashRegisterIcon,
  StorefrontIcon,
  GearIcon,
  ListIcon,
  XIcon,
  ReceiptIcon,
  SignOutIcon,
  BellRingingIcon,
  UserCircleIcon,
} from "@phosphor-icons/react";
import { logout } from "../../services/authService.ts";
import { NavigationContainer } from "./NavigationStyles.ts";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import CashStatus from "../CashStatus/CashStatus.tsx";

const ONLINE_NOTIFICATION_KEY = "boutique-online-order-notifications";
const ORDER_NOTIFICATION_KEY = "boutique-online-comanda-notifications";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showMenu, setShowMenu] = useState(false);
  const cashRegisters = useSelector(
    (state: RootState) => state.cashRegister.cashRegister,
  );
  const hasOpenCashRegister = cashRegisters.some(
    (cashRegister) => cashRegister.status_cash_register === "open",
  );
  const establishmentName = useSelector(
    (state: RootState) => state.establishment.name,
  );
  const [onlineNotifications, setOnlineNotifications] = useState(() => {
    const stored = Number(localStorage.getItem(ONLINE_NOTIFICATION_KEY) || 0);
    return Number.isFinite(stored) ? Math.max(0, stored) : 0;
  });
  const [orderNotifications, setOrderNotifications] = useState(() => {
    const stored = Number(localStorage.getItem(ORDER_NOTIFICATION_KEY) || 0);
    return Number.isFinite(stored) ? Math.max(0, stored) : 0;
  });
  const navigationRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        navigationRef.current &&
        !navigationRef.current.contains(event.target as Node)
      )
        setShowMenu(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const playAlert = () => {
      try {
        const AudioContextClass =
          window.AudioContext ||
          (
            window as typeof window & {
              webkitAudioContext?: typeof AudioContext;
            }
          ).webkitAudioContext;
        if (!AudioContextClass) return;
        const context = new AudioContextClass();
        if (context.state === "suspended") void context.resume();
        const now = context.currentTime;
        [880, 1175, 880, 1175, 988, 1175].forEach((frequency, index) => {
          const oscillator = context.createOscillator();
          const gain = context.createGain();
          const start = now + index * 0.24;
          oscillator.type = "square";
          oscillator.frequency.value = frequency;
          gain.gain.setValueAtTime(0.0001, start);
          gain.gain.exponentialRampToValueAtTime(0.48, start + 0.025);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.19);
          oscillator.connect(gain);
          gain.connect(context.destination);
          oscillator.start(start);
          oscillator.stop(start + 0.2);
        });
        window.setTimeout(() => void context.close(), 1900);
      } catch (error) {
        console.warn("No se pudo reproducir el sonido de pedidos:", error);
      }
    };
    const handleOnlineNotification = () => {
      if (window.location.pathname !== "/orders/online-orders")
        setOnlineNotifications((count) => {
          const next = count + 1;
          localStorage.setItem(ONLINE_NOTIFICATION_KEY, String(next));
          return next;
        });
      playAlert();
    };
    const handleOrderNotification = () => {
      if (window.location.pathname !== "/orders")
        setOrderNotifications((count) => {
          const next = count + 1;
          localStorage.setItem(ORDER_NOTIFICATION_KEY, String(next));
          return next;
        });
      playAlert();
    };
    window.addEventListener(
      "online-order-notification",
      handleOnlineNotification,
    );
    window.addEventListener(
      "online-comanda-notification",
      handleOrderNotification,
    );
    return () => {
      window.removeEventListener(
        "online-order-notification",
        handleOnlineNotification,
      );
      window.removeEventListener(
        "online-comanda-notification",
        handleOrderNotification,
      );
    };
  }, []);

  useEffect(() => {
    if (location.pathname === "/orders/online-orders") {
      setOnlineNotifications(0);
      localStorage.removeItem(ONLINE_NOTIFICATION_KEY);
    }
    if (location.pathname === "/orders") {
      setOrderNotifications(0);
      localStorage.removeItem(ORDER_NOTIFICATION_KEY);
    }
    setShowMenu(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    setShowMenu(false);
    navigate("/login", { replace: true });
  };
  const badge = (count: number, label: string) =>
    count > 0 ? (
      <span className="notification-badge" aria-label={`${count} ${label}`}>
        {count > 99 ? "99+" : count}
      </span>
    ) : null;

  return (
    <NavigationContainer ref={navigationRef}>
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setShowMenu((current) => !current)}
        aria-label={showMenu ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={showMenu}
      >
        {showMenu ? (
          <XIcon size={22} weight="bold" />
        ) : (
          <ListIcon size={22} weight="bold" />
        )}
      </button>

      <div className={`navigation-panel ${showMenu ? "open" : ""}`}>
        <div className="navigation-scroll">
          <p className="navigation-heading">Operación</p>
          <nav className="navigation-links" aria-label="Operación">
            <NavLink to="/" end>
              <HouseIcon size={25} weight="regular" />
              <span>Inicio</span>
            </NavLink>
            <NavLink to="/products" end>
              <PackageIcon size={25} weight="regular" />
              <span>Productos</span>
            </NavLink>
            <NavLink to="/promotions" end>
              <TagIcon size={25} weight="regular" />
              <span>Ofertas</span>
            </NavLink>
            {hasOpenCashRegister && (
              <NavLink to="/orders/new" end>
                <ShoppingCartIcon size={25} weight="regular" />
                <span>Pedidos físicos</span>
              </NavLink>
            )}
            {hasOpenCashRegister && (
              <NavLink to="/orders/online-orders" end>
                <GlobeIcon size={25} weight="regular" />
                <span>Pedidos online</span>
                {badge(onlineNotifications, "notificaciones sin revisar")}
              </NavLink>
            )}
            <NavLink to="/orders" end>
              <ClipboardTextIcon size={25} weight="regular" />
              <span>Comandas</span>
              {badge(orderNotifications, "comandas online sin revisar")}
            </NavLink>
            <NavLink to="/cashRegister" end>
              <CashRegisterIcon size={25} weight="regular" />
              <span>Caja</span>
            </NavLink>
            <NavLink to="/invoicing" end>
              <ReceiptIcon size={25} weight="regular" />
              <span>Facturación</span>
            </NavLink>
            <NavLink to="/store" end>
              <StorefrontIcon size={25} weight="regular" />
              <span>Tienda online</span>
            </NavLink>
            <NavLink to="/notifications" end>
              <BellRingingIcon size={25} weight="regular" />
              <span>Notificaciones</span>
            </NavLink>
          </nav>
          <p className="navigation-heading administration-heading">
            Administración
          </p>
          <nav className="navigation-links" aria-label="Administración">
            <NavLink to="/settings" end>
              <GearIcon size={25} weight="regular" />
              <span>Panel de configuración</span>
            </NavLink>
          </nav>
        </div>

        <div className="navigation-footer">
          <div className="user-card">
            <div className="user-summary">
              <span className="user-avatar">
                <UserCircleIcon size={48} weight="light" />
              </span>
              <span className="user-copy">
                <strong>Usuario activo</strong>
                <small>Sesión iniciada</small>
              </span>
            </div>
            <button
              type="button"
              className="logout-button"
              onClick={handleLogout}
              aria-label="Cerrar sesión"
            >
              <SignOutIcon size={22} weight="regular" />
              <span>Cerrar sesión</span>
            </button>
          </div>
        </div>
      </div>
    </NavigationContainer>
  );
};

export default Navigation;
