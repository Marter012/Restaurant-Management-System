import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  CashRegisterIcon,
  GearIcon,
  PrinterIcon,
  UsersIcon,
  ReceiptIcon,
} from "@phosphor-icons/react";
import SettingsArca from "./SettingsArca.tsx";

import HistoryCash from "../../components/HistoryCash/HistoryCash.tsx";
import PrintStatus from "../../components/PrintStatusModal/PrintStatusModal.tsx";
import SettingsGeneral from "./SettingsGeneral/SettingsGeneral.tsx";

import { SettingsTabs, SettingsTab, SettingsPanel } from "./SettingsStyles.ts";

import { ContainerPage } from "../../Pages/PageStyles.ts";
import type { RootState } from "../../store/store.ts";
import ManageUser from "../../components/ManageUsers/ManageUser.tsx";

type SettingsSection = "general" | "users" | "printing" | "cash" | "arca";

interface SettingsLocationState {
  section?: unknown;
  forceCredentialUpdate?: unknown;
}

const getSectionFromState = (state: unknown): SettingsSection => {
  if (!state || typeof state !== "object") return "general";
  const section = (state as SettingsLocationState).section;
  if (
    section === "general" ||
    section === "users" ||
    section === "printing" ||
    section === "cash" ||
    section === "arca"
  )
    return section;
  return "general";
};

const Settings = () => {
  const location = useLocation();
  const mustChangeCredentials = useSelector(
    (state: RootState) => state.user.mustChangeCredentials,
  );
  const forceCredentialUpdate = mustChangeCredentials;

  const [activeSection, setActiveSection] = useState<SettingsSection>(() =>
    forceCredentialUpdate ? "users" : getSectionFromState(location.state),
  );

  // Cada sección se monta la primera vez que se visita y permanece montada.
  // Así conserva su estado y no repite las consultas iniciales al cambiar de pestaña.
  const [visitedSections, setVisitedSections] = useState<Set<SettingsSection>>(
    () =>
      new Set([
        forceCredentialUpdate ? "users" : getSectionFromState(location.state),
      ]),
  );

  const selectSection = (section: SettingsSection) => {
    setActiveSection(section);
    setVisitedSections((current) => {
      if (current.has(section)) return current;
      const next = new Set(current);
      next.add(section);
      return next;
    });
  };

  useEffect(() => {
    const nextSection = forceCredentialUpdate
      ? "users"
      : getSectionFromState(location.state);
    setActiveSection(nextSection);
    setVisitedSections((current) => {
      if (current.has(nextSection)) return current;
      const next = new Set(current);
      next.add(nextSection);
      return next;
    });
  }, [location.key, location.state, forceCredentialUpdate]);

  return (
    <ContainerPage>
      {!forceCredentialUpdate && (
        <SettingsTabs role="tablist" aria-label="Secciones de configuración">
          <SettingsTab
            id="settings-tab-general"
            type="button"
            role="tab"
            aria-selected={activeSection === "general"}
            aria-controls="settings-panel"
            tabIndex={activeSection === "general" ? 0 : -1}
            $active={activeSection === "general"}
            onClick={() => selectSection("general")}
          >
            <GearIcon /> <span>General</span>
          </SettingsTab>
          <SettingsTab
            id="settings-tab-users"
            type="button"
            role="tab"
            aria-selected={activeSection === "users"}
            aria-controls="settings-panel"
            tabIndex={activeSection === "users" ? 0 : -1}
            $active={activeSection === "users"}
            onClick={() => selectSection("users")}
          >
            <UsersIcon /> <span>Usuarios</span>
          </SettingsTab>
          <SettingsTab
            id="settings-tab-printing"
            type="button"
            role="tab"
            aria-selected={activeSection === "printing"}
            aria-controls="settings-panel"
            tabIndex={activeSection === "printing" ? 0 : -1}
            $active={activeSection === "printing"}
            onClick={() => selectSection("printing")}
          >
            <PrinterIcon /> <span>Impresión</span>
          </SettingsTab>
          <SettingsTab
            id="settings-tab-cash"
            type="button"
            role="tab"
            aria-selected={activeSection === "cash"}
            aria-controls="settings-panel"
            tabIndex={activeSection === "cash" ? 0 : -1}
            $active={activeSection === "cash"}
            onClick={() => selectSection("cash")}
          >
            <CashRegisterIcon /> <span>Cajas</span>
          </SettingsTab>
          <SettingsTab
            id="settings-tab-arca"
            type="button"
            role="tab"
            aria-selected={activeSection === "arca"}
            aria-controls="settings-panel"
            tabIndex={activeSection === "arca" ? 0 : -1}
            $active={activeSection === "arca"}
            onClick={() => selectSection("arca")}
          >
            <ReceiptIcon /> <span>ARCA</span>
          </SettingsTab>
        </SettingsTabs>
      )}

      <SettingsPanel
        id="settings-panel"
        role="tabpanel"
        aria-labelledby={
          forceCredentialUpdate ? undefined : `settings-tab-${activeSection}`
        }
        tabIndex={0}
      >
        {forceCredentialUpdate ? (
          <ManageUser forceCredentialUpdate />
        ) : (
          <>
            {visitedSections.has("general") && (
              <div hidden={activeSection !== "general"}>
                <SettingsGeneral />
              </div>
            )}
            {visitedSections.has("users") && (
              <div hidden={activeSection !== "users"}>
                <ManageUser />
              </div>
            )}
            {visitedSections.has("printing") && (
              <div hidden={activeSection !== "printing"}>
                <PrintStatus />
              </div>
            )}
            {visitedSections.has("cash") && (
              <div hidden={activeSection !== "cash"}>
                <HistoryCash />
              </div>
            )}
            {visitedSections.has("arca") && (
              <div hidden={activeSection !== "arca"}>
                <SettingsArca />
              </div>
            )}
          </>
        )}
      </SettingsPanel>
    </ContainerPage>
  );
};

export default Settings;
