import axios from "axios";

export const getAxiosErrorMessage = (error: unknown, fallback?: string): string => {
  if (!axios.isAxiosError(error)) {
    return "Ocurrió un error inesperado.";
  }

  // No registrar cuerpos de respuesta: pueden contener datos personales o información sensible.
  console.error("Error de API", { status: error.response?.status, code: error.code });

  if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
    return "El servidor tardó demasiado en responder. La solicitud se canceló por tiempo de espera; intentá nuevamente.";
  }

  if (!error.response && error.code === "ERR_NETWORK") {
    return "No se pudo conectar con el servidor. Verificá tu conexión e intentá nuevamente.";
  }

  const data = error.response?.data;

  if (typeof data?.detail === "string") {
    return data.detail;
  }

  if (Array.isArray(data?.detail)) {
    return data.detail
      .map((item: any) => {
        if (item?.msg) {
          const location = Array.isArray(item.loc) ? item.loc.join(".") : "";

          return location ? `${location}: ${item.msg}` : item.msg;
        }

        return JSON.stringify(item);
      })
      .join(" | ");
  }

  if (typeof data?.message === "string") {
    return data.message;
  }

  if (error.message) {
    return error.message;
  }

  return fallback ? fallback : "Ocurrio un error no reconocido";
};
