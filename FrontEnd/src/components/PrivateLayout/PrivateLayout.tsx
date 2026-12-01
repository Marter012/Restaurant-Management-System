import { useEffect, useState, type ReactNode } from "react";
import { Navigate, useOutlet, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  ShieldCheckIcon
} from "@phosphor-icons/react";

import type { AppDispatch, RootState } from "../../store/store.ts";
import AppInitializer from "../../initialization/appInitializer.tsx";
import {
  ensureValidAccessToken,
  startTokenRefresh,
  stopTokenRefresh,
} from "../../services/authRefresh.ts";
import { getMe, logout } from "../../services/authService.ts";
import {
  setMustChangeCredentials,
  logoutUser,
  loginUser,
} from "../../store/slices/userSlice.ts";
import NavBar from "../NavBar/NavBar.tsx";
import ModalForm from "../ModalForm/ModalForm.tsx";

import {
  SessionContainer,
  SessionCard,
  SessionLogo,
  SessionTitle,
  SessionDescription,
  SpinnerContainer,
  Spinner,
  PrivateLayoutContainer,
  MainContent,
} from "./PrivateLayoutStyles.ts";

const AUTH_INITIALIZED_KEY = "auth-initialized";
const SESSION_EXPIRED_EVENT = "boutique-sabores:session-expired";

interface CurrentUserResponse {
  must_change_credentials?: boolean;
}

const CachedOutlet = () => {
  const location = useLocation();
  const outlet = useOutlet();
  const [pages, setPages] = useState<Array<{ key: string; element: ReactNode }>>([]);
  useEffect(() => {
    setPages((current) => {
      if (current.some((page) => page.key === location.pathname)) return current;
      return [...current, { key: location.pathname, element: outlet }];
    });
  }, [location.pathname]);
  return <>{pages.map((page) => <div key={page.key} style={{ display: page.key === location.pathname ? "contents" : "none" }} aria-hidden={page.key !== location.pathname}>{page.element}</div>)}{!pages.some((page) => page.key === location.pathname) ? outlet : null}</>;
};

const PrivateLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();

  const mustChangeCredentials = useSelector(
    (state: RootState) => state.user.mustChangeCredentials,
  );

  const [authReady, setAuthReady] = useState(false);
  const [showCredentialNotice, setShowCredentialNotice] = useState(false);

  useEffect(() => {
    const handleSessionExpired = () => {
      logout();
      stopTokenRefresh();
      dispatch(logoutUser());
      sessionStorage.removeItem(AUTH_INITIALIZED_KEY);
      sessionStorage.removeItem("app-initialized");
      navigate("/login", { replace: true });
    };

    window.addEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired);
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired);
  }, [dispatch, navigate]);

  useEffect(() => {
    if (!mustChangeCredentials) {
      setShowCredentialNotice(false);
    }
  }, [mustChangeCredentials]);

  useEffect(() => {
    let mounted = true;

    const initializeSession = async () => {
      try {
        const isValid = await ensureValidAccessToken();

        if (!mounted) return;

        if (!isValid) {
          dispatch(logoutUser());
          sessionStorage.removeItem(AUTH_INITIALIZED_KEY);
          sessionStorage.removeItem("app-initialized");
          stopTokenRefresh();
          navigate("/login", { replace: true });
          return;
        }

        const currentUser = (await getMe(true)) as CurrentUserResponse;

        if (!mounted) return;

        const pending = Boolean(currentUser.must_change_credentials);

        dispatch(loginUser());
        dispatch(setMustChangeCredentials(pending));

        setShowCredentialNotice(pending);

        startTokenRefresh();

        sessionStorage.setItem(AUTH_INITIALIZED_KEY, "true");

        setAuthReady(true);
      } catch (error) {
        console.error("Error inicializando la sesión privada:", error);

        if (!mounted) return;

        const status = (error as any)?.response?.status;
        const transientRefreshFailure = Boolean((error as any)?.authRefreshTransient);

                                                                       
                                                                            
        if ((status === 401 || status === 403) && !transientRefreshFailure) {
          logout();
          dispatch(logoutUser());
          sessionStorage.removeItem(AUTH_INITIALIZED_KEY);
          sessionStorage.removeItem("app-initialized");
          stopTokenRefresh();
          navigate("/login", { replace: true });
        } else {
                                                                         
          setAuthReady(true);
        }
      }
    };

    void initializeSession();

    return () => {
      mounted = false;
      stopTokenRefresh();
    };
  }, [dispatch, navigate]);

  useEffect(() => {
    if (
      authReady &&
      mustChangeCredentials &&
      location.pathname !== "/settings"
    ) {
      navigate("/settings", {
        replace: true,
        state: { section: "users", forceCredentialUpdate: true },
      });
    }
  }, [authReady, mustChangeCredentials, location.pathname, navigate]);

  if (!authReady) {
    return (
      <SessionContainer>
        <SessionCard>
          <SessionLogo>BS</SessionLogo>

          <SessionTitle>Boutique de Sabores</SessionTitle>

          <SessionDescription>
            Estamos preparando todo para vos
          </SessionDescription>

          <SpinnerContainer>
            <Spinner />
          </SpinnerContainer>

          <span>Verificando tu sesión...</span>

          <SessionDescription>
            Un momento, por favor.
          </SessionDescription>
        </SessionCard>
      </SessionContainer>
    );
  }

  if (mustChangeCredentials && location.pathname !== "/settings") {
    return (
      <Navigate
        to="/settings"
        replace
        state={{ section: "users", forceCredentialUpdate: true }}
      />
    );
  }

  return (
    <AppInitializer>
      <PrivateLayoutContainer>
        {!mustChangeCredentials && <NavBar />}

        <MainContent>
          <CachedOutlet />
        </MainContent>
      </PrivateLayoutContainer>

      <ModalForm
        isOpen={showCredentialNotice}
        title="Actualización de seguridad obligatoria"
        description="Antes de utilizar el sistema, necesitás actualizar las credenciales iniciales."
        icon={<ShieldCheckIcon />}
        onClose={() => {
          setShowCredentialNotice(false);
          navigate("/settings", {
            replace: true,
            state: { section: "users", forceCredentialUpdate: true },
          });
        }}
        closeOnOverlayClick={false}
        closeOnEscape={false}
        size="compact"
        footerActions={
          <button
            type="button"
            onClick={() => {
              setShowCredentialNotice(false);
              navigate("/settings", {
                replace: true,
                state: { section: "users", forceCredentialUpdate: true },
              });
            }}
          >
            Ir a actualizar credenciales
          </button>
        }
      >
        <p>
          La cuenta administradora inicial todavía utiliza las credenciales
          predeterminadas. Para proteger el acceso, cambiá tu email y establecé
          una contraseña nueva.
        </p>
      </ModalForm>
    </AppInitializer>
  );
};

export default PrivateLayout;