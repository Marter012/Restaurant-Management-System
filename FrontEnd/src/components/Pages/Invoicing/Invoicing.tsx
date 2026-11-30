import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";
import { useSelector } from "react-redux";
import {
  ArrowClockwiseIcon,
  CheckCircleIcon,
  FileTextIcon,
  ReceiptIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import {
  getInvoicingStatusAPI,
  getInvoicesAPI,
  createInvoiceDraftAPI,
} from "../../../services/invoicingService.ts";
import type { RootState } from "../../../store/store.ts";
import type { IOrder } from "../../../interfaces/Order.ts";
import { ContainerPage } from "../PageStyles.ts";

type Status = {
  provider: string;
  environment: string;
  configured: boolean;
  connection_validated: boolean;
  ready_to_issue: boolean;
  message: string;
  cuit?: string;
  legal_name?: string;
  tax_condition?: string;
  point_of_sale?: number;
  certificate_configured?: boolean;
  private_key_configured?: boolean;
};
type Invoice = {
  order_id?: string;
  voucher_type: string;
  receiver_name: string;
  receiver_document_type: number;
  receiver_document_number: string;
  total: number;
  status: string;
  created_at: string;
  concept: string;
  environment?: string;
  point_of_sale?: number;
};
import {
  InvoicePage as Page,
  InvoiceHeader as Header,
  InvoicePanel as Panel,
  InvoiceBadge as Badge,
  InvoiceGrid as Grid,
  InvoiceMetric as Metric,
  InvoiceField as Field,
  InvoiceFormGrid as FormGrid,
  InvoiceButton as Button,
  InvoiceSecondaryButton as Secondary,
  InvoiceNote as Note,
  InvoiceAlert as Alert,
  InvoiceTableWrap as TableWrap,
  InvoiceActions as Actions,
} from "./InvoicingStyles.ts";

const money = (value: number) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 2,
  }).format(Number(value) || 0);

export default function Invoicing() {
  const orders = useSelector((state: RootState) => state.orders.orders);
  const [status, setStatus] = useState<Status | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [receiverName, setReceiverName] = useState("");
  const [documentType, setDocumentType] = useState("99");
  const [documentNumber, setDocumentNumber] = useState("0");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [statusResult, invoiceResult] = await Promise.all([
        getInvoicingStatusAPI<Status>(),
        getInvoicesAPI<Invoice[]>(),
      ]);
      setStatus(statusResult);
      setInvoices(invoiceResult);
    } catch (e: any) {
      setError(
        e?.response?.data?.detail ||
          "No se pudo consultar la información de facturación.",
      );
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  const selectedOrder = useMemo<IOrder | undefined>(
    () => orders.find((order) => order.id === selectedOrderId),
    [orders, selectedOrderId],
  );
  const availableOrders = useMemo(
    () =>
      orders.filter(
        (order) =>
          order.status_payment !== "cancelled" &&
          order.status &&
          !invoices.some(
            (invoice) =>
              invoice.order_id === order.id && invoice.status !== "rejected",
          ),
      ),
    [orders, invoices],
  );
  const draftTotal = Number(selectedOrder?.total_price || 0);
  const isMono = status?.tax_condition === "monotributo";

  const createDraft = async (event: FormEvent) => {
    event.preventDefault();
    if (!selectedOrder || !receiverName.trim()) return;
    setSaving(true);
    setError("");
    setMessage("");
    try {
      await createInvoiceDraftAPI({
        order_id: selectedOrder.id,
        voucher_type: "C",
        receiver_name: receiverName.trim(),
        receiver_document_type: Number(documentType),
        receiver_document_number: documentNumber.trim() || "0",
        total: draftTotal,
        concept: "Productos alimenticios",
      });
      setMessage(
        "Borrador fiscal creado y vinculado a la comanda. Todavía no se emitió un comprobante ni se generó un CAE.",
      );
      setSelectedOrderId("");
      setReceiverName("");
      setDocumentType("99");
      setDocumentNumber("0");
      await load();
    } catch (e: any) {
      setError(e?.response?.data?.detail || "No se pudo crear el borrador.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <ContainerPage>
      <Page>
        <Header>
          <div>
            <h1>
              <ReceiptIcon
                size={25}
              />
              Facturación ARCA
            </h1>
            <p>
              Preparación y seguimiento de comprobantes vinculados a comandas.
            </p>
          </div>
          <Secondary
            type="button"
            onClick={() => void load()}
            disabled={loading}
          >
            <ArrowClockwiseIcon size={17} />
            Actualizar
          </Secondary>
        </Header>
        {error && (
          <Alert $ok={false}>
            <WarningCircleIcon size={20} />
            {error}
          </Alert>
        )}
        {message && (
          <Alert $ok>
            <CheckCircleIcon size={20} />
            {message}
          </Alert>
        )}
        <Panel>
          <Header>
            <div>
              <h2>
                Estado de la integración
              </h2>
              <p>
                {status?.provider || "ARCA WSAA / WSFEv1"} ·{" "}
                {status?.environment === "produccion"
                  ? "Producción"
                  : "Homologación"}
              </p>
            </div>
            <Badge $ok={!!status?.connection_validated}>
              {status?.connection_validated
                ? "Conexión verificada"
                : "Configuración pendiente"}
            </Badge>
          </Header>
          <Grid>
            <Metric>
              <span>CUIT emisor</span>
              <strong>{status?.cuit || "Pendiente"}</strong>
            </Metric>
            <Metric>
              <span>Razón social</span>
              <strong>{status?.legal_name || "Pendiente"}</strong>
            </Metric>
            <Metric>
              <span>Punto de venta</span>
              <strong>{status?.point_of_sale || "Pendiente"}</strong>
            </Metric>
            <Metric>
              <span>Certificado</span>
              <strong>
                {status?.certificate_configured ? "Guardado" : "Pendiente"}
              </strong>
            </Metric>
            <Metric>
              <span>WSAA + WSFEv1</span>
              <strong>
                {status?.connection_validated ? "Verificados" : "Sin validar"}
              </strong>
            </Metric>
            <Metric>
              <span>Comprobantes registrados</span>
              <strong>{invoices.length}</strong>
            </Metric>
          </Grid>
          {!status?.connection_validated && (
            <Alert $ok={false}>
              <WarningCircleIcon size={20} />
              <span>
                {status?.message ||
                  "Configurá ARCA desde Configuración → ARCA y validá la conexión antes de preparar facturas."}
              </span>
            </Alert>
          )}
          {status?.connection_validated && (
            <Alert $ok>
              <CheckCircleIcon size={20} />
              <span>
                La autenticación y consulta del servicio respondieron
                correctamente. La emisión FECAESolicitar aún no está habilitada
                en esta entrega.
              </span>
            </Alert>
          )}
        </Panel>
        <Panel>
          <div>
            <h2>
              Preparar comprobante desde una comanda
            </h2>
            <Note>
              Seleccioná una comanda y completá los datos del receptor. El total
              se toma de la comanda y no se modifica desde facturación.
            </Note>
          </div>
          {!status?.connection_validated ? (
            <Alert $ok={false}>
              <WarningCircleIcon size={20} />
              Primero completá y validá el Panel ARCA.
            </Alert>
          ) : !isMono ? (
            <Alert $ok={false}>
              <WarningCircleIcon size={20} />
              La condición fiscal configurada no corresponde al flujo C
              habilitado en esta versión. No se preparan comprobantes con reglas
              fiscales incompatibles.
            </Alert>
          ) : (
            <form onSubmit={createDraft}>
              <FormGrid>
                <Field>
                  Comanda
                  <select
                    required
                    value={selectedOrderId}
                    onChange={(e) => setSelectedOrderId(e.target.value)}
                  >
                    <option value="">Seleccionar comanda…</option>
                    {availableOrders.map((order) => (
                      <option key={order.id} value={order.id}>
                        #{String(order.order_number).padStart(4, "0")} ·{" "}
                        {order.customer_name || "Sin nombre"} ·{" "}
                        {money(order.total_price)}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field>
                  Tipo de comprobante
                  <select value="C" disabled>
                    <option value="C">Factura C</option>
                  </select>
                </Field>
                <Field>
                  Nombre / razón social del receptor
                  <input
                    required
                    value={receiverName}
                    onChange={(e) => setReceiverName(e.target.value)}
                    placeholder="Nombre del cliente"
                  />
                </Field>
                <Field>
                  Tipo de documento
                  <select
                    value={documentType}
                    onChange={(e) => setDocumentType(e.target.value)}
                  >
                    <option value="99">
                      Consumidor final / sin identificar
                    </option>
                    <option value="96">DNI</option>
                    <option value="80">CUIT</option>
                    <option value="86">CUIL</option>
                    <option value="87">CDI</option>
                  </select>
                </Field>
                <Field>
                  Número de documento
                  <input
                    value={documentNumber}
                    onChange={(e) =>
                      setDocumentNumber(e.target.value.replace(/\D/g, ""))
                    }
                    placeholder="0 para consumidor final"
                  />
                </Field>
                <Metric>
                  <span>Total de la comanda</span>
                  <strong>{money(draftTotal)}</strong>
                </Metric>
              </FormGrid>
              <Actions>
                <Button
                  type="submit"
                  disabled={
                    saving ||
                    !selectedOrder ||
                    !receiverName.trim() ||
                    draftTotal <= 0
                  }
                >
                  <FileTextIcon size={18} />
                  {saving ? "Creando borrador…" : "Crear borrador"}
                </Button>
              </Actions>
            </form>
          )}
        </Panel>
        <Panel>
          <div>
            <h2>
              Historial de comprobantes
            </h2>
            <Note>
              Los borradores no son comprobantes fiscales autorizados. El CAE
              solo se mostrará cuando la autorización real de ARCA esté
              implementada.
            </Note>
          </div>
          {loading ? (
            <Note>Cargando comprobantes…</Note>
          ) : invoices.length === 0 ? (
            <Note>Todavía no hay borradores ni comprobantes registrados.</Note>
          ) : (
            <TableWrap>
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Comanda</th>
                    <th>Tipo</th>
                    <th>Receptor</th>
                    <th>Total</th>
                    <th>Ambiente</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice, index) => (
                    <tr key={`${invoice.created_at}-${index}`}>
                      <td>
                        {new Date(invoice.created_at).toLocaleString("es-AR")}
                      </td>
                      <td>{invoice.order_id || "—"}</td>
                      <td>{invoice.voucher_type}</td>
                      <td>{invoice.receiver_name}</td>
                      <td>{money(invoice.total)}</td>
                      <td>{invoice.environment || "—"}</td>
                      <td>{invoice.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TableWrap>
          )}
        </Panel>
      </Page>
    </ContainerPage>
  );
}
