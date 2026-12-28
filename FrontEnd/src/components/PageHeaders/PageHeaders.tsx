import { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import {
  HouseIcon,
  BellIcon,
  SignOutIcon,
} from "@phosphor-icons/react";

import { getMe, logout, type User } from "../../services/authService.ts";

import {
  PageHeaderWrapper,
  TopBar,
  Breadcrumb,
  BreadcrumbSeparator,
  CurrentPage,
  TopBarRight,
  NotificationButton,
  NotificationDot,
  UserContainer,
  UserButton,
  ProfileAvatar,
  ProfileDropdown,
  DropdownButton,
  PageHeaderContainer,
  TitleContainer,
  Actions,
  CashStatusHeaderSlot,
} from "./PageHeadersStyles.ts";

import type { ReactNode } from "react";
import CashStatus from "../CashStatus/CashStatus.tsx";

interface PageHeaderProps {
  title: string;
  description: string;
  children?: ReactNode;
}

const PageHeader = ({ title, description, children }: PageHeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState<User | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  // Obtener usuario autenticado
  useEffect(() => {
    let isMounted = true;

    const loadUser = async () => {
      try {
        const currentUser = await getMe();

        if (isMounted) {
          setUser(currentUser);
        }
      } catch (error) {
        console.error("Error al obtener el usuario:", error);
      }
    };

    void loadUser();

    return () => {
      isMounted = false;
    };
  }, []);

  // Cerrar menú al hacer clic afuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Cerrar menú al cambiar de página
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const username = user?.username || "Usuario";

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate("/login", { replace: true });
  };

  return (
    <PageHeaderWrapper>
      {/* BARRA SUPERIOR GLOBAL */}
      <TopBar>
        <Breadcrumb>
          <button
            type="button"
            aria-label="Ir al inicio"
            onClick={() => navigate("/")}
          >
            <HouseIcon size={18} weight="regular" />
          </button>

          <span className="establishment-name">Boutique de Sabores</span>

          <BreadcrumbSeparator>/</BreadcrumbSeparator>

          <CurrentPage>{title}</CurrentPage>
        </Breadcrumb>

        <TopBarRight>
          <CashStatusHeaderSlot>
            <CashStatus viewMode="mobile" />
          </CashStatusHeaderSlot>

          <NotificationButton
            type="button"
            aria-label="Notificaciones"
            onClick={() => navigate("/notifications")}
          >
            <BellIcon size={25} weight="regular" />
            <NotificationDot />
          </NotificationButton>

          <UserContainer ref={profileRef}>
            <UserButton
              type="button"
              onClick={() => setIsOpen((previous) => !previous)}
              aria-label="Opciones de usuario"
              aria-expanded={isOpen}
            >
              <ProfileAvatar>{username.charAt(0).toUpperCase()}</ProfileAvatar>
            </UserButton>

            {isOpen && (
              <ProfileDropdown>
                <div className="profile-details">
                  <strong>{username}</strong>
                  <span>
                    {user?.role === "admin"
                      ? "Administrador"
                      : user?.role || "Usuario"}
                  </span>
                </div>

                <DropdownButton type="button" onClick={handleLogout}>
                  <SignOutIcon size={18} />
                  Cerrar sesión
                </DropdownButton>
              </ProfileDropdown>
            )}
          </UserContainer>
        </TopBarRight>
      </TopBar>

      {/* HEADER PROPIO DE CADA PÁGINA */}
      <PageHeaderContainer>
        <TitleContainer>
          <h2>{title}</h2>
          <p>{description}</p>
        </TitleContainer>

        {children && <Actions>{children}</Actions>}
      </PageHeaderContainer>
    </PageHeaderWrapper>
  );
};

export default PageHeader;
