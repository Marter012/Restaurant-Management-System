import { WarningCircleIcon, XCircleIcon } from "@phosphor-icons/react";
import {
  CancelOrderContainer,
  CancelOrderIcon,
  CancelOrderTitle,
  CancelOrderDescription,
  CancelOrderName,
  CancelOrderNotice,
} from "./ModalOrderCancelStyles.ts";
import type { IOrder } from "../../../interfaces/Order.ts";

interface Props {
  order: IOrder;
  relatedOrdersCount: number;
}

export default function ModalOrderCancel({ order, relatedOrdersCount }: Props) {
  return (
    <CancelOrderContainer>
      <CancelOrderIcon>
        <WarningCircleIcon />
      </CancelOrderIcon>
      <CancelOrderTitle>¿Cancelar esta comanda?</CancelOrderTitle>
      <CancelOrderDescription>
        Se ejecutará el proceso de cancelación correspondiente: devolución de
        stock y, si hubo pagos registrados, generación de los movimientos de
        reembolso.
      </CancelOrderDescription>
      <CancelOrderName>
        Comanda #{String(order.order_number).padStart(4, "0")}
        {order.additional_number
          ? `-${String(order.additional_number).padStart(2, "0")}`
          : ""}
      </CancelOrderName>
      {relatedOrdersCount > 1 && (
        <CancelOrderNotice>
          <XCircleIcon /> También se cancelarán sus {relatedOrdersCount - 1}{" "}
          comandas adicionales vinculadas.
        </CancelOrderNotice>
      )}
      <CancelOrderDescription>
        Después de cancelarla, quedará anulada mediante un borrado lógico y
        dejará de figurar como activa.
      </CancelOrderDescription>
    </CancelOrderContainer>
  );
}
