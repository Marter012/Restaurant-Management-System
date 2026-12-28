import { useCallback, useRef, useState } from "react";
import { useDispatch } from "react-redux";

import CashDay from "../../components/CashDay/CashDay.tsx";
import HistoryCash from "../../components/HistoryCash/HistoryCash.tsx";
import PageHeader from "../../components/PageHeaders/PageHeaders.tsx";
import { ContainerPage } from "../PageStyles.ts";

import type { RootState, AppDispatch } from "../../store/store.ts";
import {
  selectDay,
  selectShift,
} from "../../store/slices/daySelectedSlice.ts";
import { getDateOnly, formatDate } from "../../components/Utils/Formats.tsx";

import {
  CashBlockedContent,
  CashBlockedIllustration,
  CashBlockedInformation,
  CashBlockedDetails,
  CashBlockedDetailRow,
} from "./CashRegisterStyles.ts";

import {
  CashRegisterNotice,
  CashRegisterNoticeIcon,
  CashRegisterNoticeContent,
  CashRegisterNoticeDetails,
  CashRegisterNoticeDetail,
} from "./CashRegisterNoticeStyles.ts";

import {
  WarningIcon,
  CalendarBlankIcon,
  ClockIcon
} from "@phosphor-icons/react";

import {
  CashRegisterIcon as CashRegisterIcon,
  LockIcon
} from "@phosphor-icons/react";
import ModalForm from "../../components/ModalForm/ModalForm.tsx";

import { CashBlockedConfirmButton } from "./CashRegisterStyles.ts";

type ActiveTab = "today" | "history";
type CashRegisterItem = RootState["cashRegister"]["cashRegister"][number];

const CashRegister = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [activeTab, setActiveTab] = useState<ActiveTab>("today");

                                           
  const [pendingCashRegister, setPendingCashRegister] =
    useState<CashRegisterItem | null>(null);

                                                          
  const [showBlockedModal, setShowBlockedModal] = useState(false);

                                       
  const [showBlockedNotice, setShowBlockedNotice] = useState(false);

                                                                          
  const hasShownBlockedModal = useRef(false);

  const handleBlockedByOpenCash = useCallback(
    (cashRegister: CashRegisterItem) => {
      setPendingCashRegister(cashRegister);

      if (!hasShownBlockedModal.current) {
        hasShownBlockedModal.current = true;

        setShowBlockedNotice(false);
        setShowBlockedModal(true);

        return;
      }

                                                                         
      setShowBlockedModal(false);
      setShowBlockedNotice(true);
    },
    [],
  );

                                                           
  const handleCloseBlockedModal = () => {
    setShowBlockedModal(false);
    setShowBlockedNotice(true);
  };

                                                        
  const handleGoToOpenCash = () => {
    if (!pendingCashRegister) return;

    const cashDate = pendingCashRegister.date
      ? getDateOnly(pendingCashRegister.date)
      : getDateOnly(pendingCashRegister.opened_at);

    setShowBlockedModal(false);
    setShowBlockedNotice(false);

    dispatch(selectDay(cashDate));
    dispatch(selectShift(pendingCashRegister.shift));

    setPendingCashRegister(null);
  };

  const blockedCashDate = pendingCashRegister
    ? pendingCashRegister.date
      ? getDateOnly(pendingCashRegister.date)
      : getDateOnly(pendingCashRegister.opened_at)
    : "";

  return (
    <ContainerPage>
      <PageHeader title="Caja" description="Control y gestión de cajas" />

      
      {activeTab === "today" && showBlockedNotice && (
        <CashRegisterNotice role="status" aria-live="polite">
          <CashRegisterNoticeIcon>
            <WarningIcon />
          </CashRegisterNoticeIcon>

          <CashRegisterNoticeContent>
            <h2>No se puede abrir una nueva caja</h2>

            <p>
              Actualmente existe otra caja abierta. Debés cerrarla antes de
              poder abrir una nueva.
            </p>

            {pendingCashRegister && (
              <CashRegisterNoticeDetails>
                <CashRegisterNoticeDetail>
                  <CalendarBlankIcon />
                  <span>
                    <strong>Día:</strong> {formatDate(blockedCashDate)}
                  </span>
                </CashRegisterNoticeDetail>

                <CashRegisterNoticeDetail>
                  <ClockIcon />
                  <span>
                    <strong>Turno:</strong>{" "}
                    {pendingCashRegister.shift === "morning"
                      ? "Mañana"
                      : "Noche"}
                  </span>
                </CashRegisterNoticeDetail>
              </CashRegisterNoticeDetails>
            )}
          </CashRegisterNoticeContent>

          <CashBlockedConfirmButton type="button" onClick={handleGoToOpenCash}>
            <CashRegisterIcon />
            Ir a la caja abierta
          </CashBlockedConfirmButton>
        </CashRegisterNotice>
      )}

      
      {activeTab === "today" ? (
        <CashDay
          setActiveTab={setActiveTab}
          onBlockedByOpenCash={handleBlockedByOpenCash}
        />
      ) : (
        <HistoryCash />
      )}

      
      {showBlockedModal && pendingCashRegister && (
        <ModalForm
          isOpen={showBlockedModal}
          title="No se puede abrir una nueva caja"
          onClose={handleCloseBlockedModal}
          size="compact"
          footerActions={
            <CashBlockedConfirmButton
              type="button"
              onClick={handleGoToOpenCash}
            >
              <CashRegisterIcon size={96} />
              Ir a la caja abierta
            </CashBlockedConfirmButton>
          }
        >
          <CashBlockedContent>
            <CashBlockedIllustration>
              <div className="illustration-circle">
                <CashRegisterIcon className="register-icon" />

                <div className="lock-icon">
                  <LockIcon />
                </div>
              </div>
            </CashBlockedIllustration>

            <CashBlockedInformation>
              <p>
                Actualmente hay una caja abierta y debe cerrarse antes de poder
                abrir otra.
              </p>

              <CashBlockedDetails>
                <CashBlockedDetailRow>
                  <CalendarBlankIcon />
                  <strong>Día:</strong>
                  <span>{formatDate(blockedCashDate)}</span>
                </CashBlockedDetailRow>

                <CashBlockedDetailRow>
                  <ClockIcon />
                  <strong>Turno:</strong>

                  <span>
                    {pendingCashRegister.shift === "morning"
                      ? "Mañana"
                      : "Noche"}
                  </span>
                </CashBlockedDetailRow>
              </CashBlockedDetails>
            </CashBlockedInformation>
          </CashBlockedContent>
        </ModalForm>
      )}
    </ContainerPage>
  );
};

export default CashRegister;
