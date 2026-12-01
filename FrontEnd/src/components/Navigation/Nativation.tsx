import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, NavLink } from "react-router-dom";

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
} from "@phosphor-icons/react";

import { logout } from "../../services/authService.ts";

import { NavigationContainer } from "./NavigationStyles.ts";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";

const ONLINE_NOTIFICATION_KEY = "boutique-online-order-notifications";
const ORDER_NOTIFICATION_KEY = "boutique-online-comanda-notifications";

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [showMenu, setShowMenu] = useState(false);
  const cashRegisters = useSelector((state: RootState) => state.cashRegister.cashRegister);
  const hasOpenCashRegister = cashRegisters.some(
    (cashRegister) => cashRegister.status_cash_register === "open",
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
      ) {
        setShowMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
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

        if (context.state === "suspended") {
          void context.resume();
        }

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
      if (window.location.pathname !== "/orders/online-orders") {
        setOnlineNotifications((count) => {
          const next = count + 1;
          localStorage.setItem(ONLINE_NOTIFICATION_KEY, String(next));
          return next;
        });
      }

      playAlert();
    };

    const handleOrderNotification = () => {
      if (window.location.pathname !== "/orders") {
        setOrderNotifications((count) => {
          const next = count + 1;
          localStorage.setItem(ORDER_NOTIFICATION_KEY, String(next));
          return next;
        });
      }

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
  }, [location.pathname]);

  const closeMenu = () => {
    setShowMenu(false);
  };

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login", { replace: true });
  };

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
          <XIcon size={10} weight="bold" />
        ) : (
          <ListIcon size={10} weight="bold" />
        )}
      </button>

      <div className={`navigation-links ${showMenu ? "open" : ""}`}>
        <NavLink to="/" end onClick={closeMenu}>
          <HouseIcon size={10} weight="duotone" style={{ color: "#38BDF8" }} />
          <span>Inicio</span>
        </NavLink>

        <NavLink to="/products" end onClick={closeMenu}>
          <PackageIcon
            size={10}
            weight="duotone"
            style={{ color: "#A3E635" }}
          />{" "}
          <span>Productos</span>
        </NavLink>

        <NavLink to="/promotions" end onClick={closeMenu}>
          <TagIcon size={10} weight="duotone" style={{ color: "#FF9F43" }} />{" "}
          <span>Ofertas</span>
        </NavLink>

        {hasOpenCashRegister && <NavLink to="/orders/new" end onClick={closeMenu}>
          <ShoppingCartIcon
            size={10}
            weight="duotone"
            style={{ color: "#2EE6A6" }}
          />{" "}
          <span>Pedidos físicos</span>
        </NavLink>}

        {hasOpenCashRegister && <NavLink to="/orders/online-orders" end onClick={closeMenu}>
          <GlobeIcon size={10} weight="duotone" style={{ color: "#22D3EE" }} />{" "}
          <span>Pedidos online</span>
          {onlineNotifications > 0 && (
            <span
              className="notification-badge"
              aria-label={`${onlineNotifications} notificaciones sin revisar`}
            >
              {onlineNotifications > 99 ? "99+" : onlineNotifications}
            </span>
          )}
        </NavLink>}

        <NavLink to="/orders" end onClick={closeMenu}>
          <ClipboardTextIcon
            size={10}
            weight="duotone"
            style={{ color: "#C4A1FF" }}
          />{" "}
          <span>Comandas</span>
          {orderNotifications > 0 && (
            <span
              className="notification-badge"
              aria-label={`${orderNotifications} comandas online sin revisar`}
            >
              {orderNotifications > 99 ? "99+" : orderNotifications}
            </span>
          )}
        </NavLink>

        <NavLink to="/cashRegister" end onClick={closeMenu}>
          <CashRegisterIcon
            size={10}
            weight="duotone"
            style={{ color: "#00E59B" }}
          />{" "}
          <span>Caja</span>
        </NavLink>

        <NavLink to="/invoicing" end onClick={closeMenu}>
          <ReceiptIcon
            size={10}
            weight="duotone"
            style={{ color: "#FF718B" }}
          />{" "}
          <span>Facturación</span>
        </NavLink>

        <NavLink to="/store" end onClick={closeMenu}>
          <StorefrontIcon
            size={10}
            weight="duotone"
            style={{ color: "#F0ABFC" }}
          />{" "}
          <span>Tienda online</span>
        </NavLink>

        <NavLink to="/notifications" end onClick={closeMenu}>
          <BellRingingIcon size={10} weight="duotone" style={{ color: "#FBBF24" }} />
          <span>Notificaciones</span>
        </NavLink>

        <NavLink to="/settings" end onClick={closeMenu}>
          <GearIcon size={10} weight="duotone" style={{ color: "#A5C4D8" }} />{" "}
          <span>Panel</span>
        </NavLink>

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
          aria-label="Cerrar sesión"
        >
          <SignOutIcon size={10} weight="bold" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </NavigationContainer>
  );
};

export default Navigation;
