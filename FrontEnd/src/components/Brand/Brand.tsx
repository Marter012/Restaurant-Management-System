import { useEffect } from "react";
import { StorefrontIcon } from "@phosphor-icons/react";
import { BrandContainer } from "./BrandStyles.ts";
import { getEstablishmentAPI } from "../../services/settingsService.ts";
import { setEstablishmentName, setEstablishmentLogo } from "../../store/slices/establishmentSlice.ts";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store.ts";

const Brand = () => {
  const dispatch = useDispatch<AppDispatch>();
  const establishmentName = useSelector((state: RootState) => state.establishment.name);
  const establishmentLogo = useSelector((state: RootState) => state.establishment.logo);

  useEffect(() => {
    let active = true;
    const loadEstablishment = async () => {
      try {
        const establishment = await getEstablishmentAPI();
        if (active && establishment.name?.trim()) {
          dispatch(setEstablishmentName(establishment.name));
          dispatch(setEstablishmentLogo(establishment.logo ?? null));
        }
      } catch (error) {
        console.error("No se pudo cargar el establecimiento:", error);
      }
    };
    void loadEstablishment();
    return () => { active = false; };
  }, [dispatch]);

  useEffect(() => {
    let favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      document.head.appendChild(favicon);
    }
    favicon.href = establishmentLogo || "/favicon.svg";
  }, [establishmentLogo]);

  const initials = establishmentName.trim().split(/\s+/).map((word) => word.charAt(0).toUpperCase()).join("").slice(0, 2) || "BS";

  return (
    <BrandContainer>
      <div className="brand-heading">
        <div className="brand-logo">
          {establishmentLogo ? <img src={establishmentLogo} alt="Logo del establecimiento" /> : initials}
        </div>
        <div className="brand-info">
          <h2 title={establishmentName}>{establishmentName || "Boutique de Sabores"}</h2>
          <span>Panel de administración</span>
        </div>
      </div>
      <div className="store-switcher" aria-label="Establecimiento activo">
        <span className="store-icon"><StorefrontIcon size={25} weight="duotone" /></span>
        <span className="store-copy">
          <strong>{establishmentName || "Local principal"}</strong>
          <span><i className="store-dot" /> Comercio activo</span>
        </span>
      </div>
    </BrandContainer>
  );
};

export default Brand;
