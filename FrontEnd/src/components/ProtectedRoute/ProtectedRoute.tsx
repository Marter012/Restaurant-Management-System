import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store.ts";
import ProcessingOverlay from "../ProcessingOverlay/ProcessingOverlay.tsx";

const ProtectedRoute = () => {
  const location = useLocation();
  const { isLoginUser, isCheckingSession } = useSelector(
    (state: RootState) => state.user,
  );

  if (isCheckingSession) {
    return <ProcessingOverlay title="Verificando sesión" message="Estamos validando tus credenciales de acceso." />;
  }

  if (!isLoginUser) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
