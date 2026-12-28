import type { ReactNode } from "react";
import { X } from "@phosphor-icons/react";

import {
  ModalContainer,
  ModalHeader,
  HeaderIdentity,
  HeaderIcon,
  HeaderText,
  CloseButton,
  ModalContent,
  ModalFooter,
  FooterActions,
  CancelButton,
  type ModalSize,
  FooterControls,
} from "./ModalFormStyles.ts";
import { Portal } from "../Portal/Portal.tsx";

interface ModalFormProps {
  isOpen: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  description?: string;
  icon?: ReactNode;
  footerActions?: ReactNode;
  cancelText?: string;
  ariaLabel?: string;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  size?: ModalSize;
  scroll?: "active" | "false";
  showCloseButton?: boolean;
  showCancelButton?: boolean;
}

const ModalForm = ({
  isOpen,
  title,
  onClose,
  children,
  description,
  icon,
  footerActions,
  cancelText = "Cancelar",
  ariaLabel,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  size = "default",
  scroll = "active",
  showCloseButton = true,
  showCancelButton = true,
}: ModalFormProps) => {
  return (
    <Portal
      isOpen={isOpen}
      onClose={onClose}
      closeOnOverlayClick={closeOnOverlayClick}
      closeOnEscape={closeOnEscape}
      ariaLabel={ariaLabel || title}
    >
      <ModalContainer $size={size} onClick={(event) => event.stopPropagation()}>
        <ModalHeader>
          <HeaderIdentity>
            {icon && <HeaderIcon>{icon}</HeaderIcon>}
            <HeaderText>
              <h2>{title}</h2>
              {description && <p>{description}</p>}
            </HeaderText>
          </HeaderIdentity>

          {showCloseButton && (
            <CloseButton
              type="button"
              onClick={onClose}
              aria-label="Cerrar modal"
            >
              <X />
            </CloseButton>
          )}
        </ModalHeader>

        <ModalContent $scroll={scroll} $fit={size === "default"}>
          {children}
        </ModalContent> 

        {(showCancelButton || footerActions) && (
          <ModalFooter>
            <FooterControls>
              {showCancelButton && (
                <CancelButton type="button" onClick={onClose}>
                  {cancelText}
                </CancelButton>
              )}

              <FooterActions>{footerActions}</FooterActions>
            </FooterControls>
          </ModalFooter>
        )}
      </ModalContainer>
    </Portal>
  );
};

export default ModalForm;
