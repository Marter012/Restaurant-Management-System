import { useEffect } from "react";
import { useDispatch } from "react-redux";

import type { AppDispatch } from "../store/store.ts";
import { loginUser, logoutUser, setSessionChecking } from "../store/slices/userSlice.ts";
import { getMe, logout } from "../services/authService.ts";
import { getRefreshToken } from "../services/authStorage.ts";
import { ensureValidAccessToken, startTokenRefresh, stopTokenRefresh } from "../services/authRefresh.ts";

interface SessionInitializerProps {
  children: React.ReactNode;
}

const SESSION_EXPIRED_EVENT = "boutique-sabores:session-expired";

const SessionInitializer = ({ children }: SessionInitializerProps) => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    let mounted = true;

    const handleSessionExpired = () => {
      logout();
      stopTokenRefresh();
      dispatch(logoutUser());
    };

    window.addEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired);

    const checkSession = async () => {
      dispatch(setSessionChecking(true));

      try {
        if (!getRefreshToken()) {
          dispatch(logoutUser());
          return;
        }

        const hasValidCredentials = await ensureValidAccessToken();
        if (!mounted) return;

        if (!hasValidCredentials) {
          logout();
          dispatch(logoutUser());
          return;
        }

        // Consulta real al servidor. Si el access token venció entre tanto,
        // el interceptor intenta renovarlo antes de repetir /auth/me.
        const user = await getMe(true);
        if (!mounted) return;

        if (user?.id && user.status) {
          dispatch(loginUser());
          startTokenRefresh();
        } else {
          logout();
          stopTokenRefresh();
          dispatch(logoutUser());
        }
      } catch (error: any) {
        console.error("Error verificando la sesión:", error);
        if (!mounted) return;

        // Un error de red no debe destruir los tokens. Si el servidor rechazó
        // la autenticación, el interceptor ya habrá intentado renovar.
        const status = error?.response?.status;
        const transientRefreshFailure = Boolean(error?.authRefreshTransient);
        if ((status === 401 || status === 403) && !transientRefreshFailure) {
          logout();
          stopTokenRefresh();
          dispatch(logoutUser());
        }
      } finally {
        if (mounted) dispatch(setSessionChecking(false));
      }
    };

    void checkSession();

    return () => {
      mounted = false;
      window.removeEventListener(SESSION_EXPIRED_EVENT, handleSessionExpired);
    };
  }, [dispatch]);

  return <>{children}</>;
};

export default SessionInitializer;
