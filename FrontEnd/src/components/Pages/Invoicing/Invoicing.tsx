import { useCallback, useEffect, useState } from "react";
import { api } from "../../../services/api.ts";
import { FileText, WarningCircle, ArrowClockwise } from "@phosphor-icons/react";
import styled from "styled-components";
import { ContainerPage } from "../PageStyles.ts";

type Status = {
  provider: string;
  environment: string;
  configured: boolean;
  ready_to_issue: boolean;
  message: string;
  cuit?: string;
  point_of_sale?: number;
  certificate_configured?: boolean;
  private_key_configured?: boolean;
  environment_valid?: boolean;
};
type Invoice = {
  voucher_type: string;
  receiver_name: string;
  total: number;
  status: string;
  created_at: string;
  concept: string;
};
const Panel = styled.section`
  background: var(--app-surface, #fff);
  color: var(--app-ink, #302016);
  border: 1px solid var(--app-border, #e6d7c5);
  border-radius: 14px;
  padding: 22px;
  margin-bottom: 18px;
`;
const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  h1 {
    margin: 0;
    font-size: 1.45rem;
  }
  p {
    margin: 6px 0 0;
    opacity: 0.72;
  }
`;
const Badge = styled.span<{ $ok: boolean }>`
  padding: 6px 11px;
  border-radius: 20px;
  font-size: 0.82rem;
  font-weight: 700;
  background: ${(p) => (p.$ok ? "#dcfce7" : "#fef3c7")};
  color: ${(p) => (p.$ok ? "#166534" : "#92400e")};
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
  margin-top: 18px;
`;
const Metric = styled.div`
  padding: 14px;
  border-radius: 10px;
  background: var(--app-canvas, #f8efe4);
  span {
    display: block;
    font-size: 0.8rem;
    opacity: 0.7;
  }
  strong {
    display: block;
    margin-top: 5px;
  }
`;
const TableWrap = styled.div`
  overflow: auto;
  table {
    width: 100%;
    border-collapse: collapse;
    min-width: 600px;
  }
  th,
  td {
    text-align: left;
    padding: 12px;
    border-bottom: 1px solid var(--app-border, #e6d7c5);
  }
  th {
    font-size: 0.82rem;
    opacity: 0.7;
  }
`;
const Button = styled.button`
  border: 0;
  border-radius: 9px;
  padding: 9px 13px;
  background: var(--app-primary, #4a2818);
  color: white;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
`;
export default function Invoicing() {
  const [status, setStatus] = useState<Status | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [s, i] = await Promise.all([
        api.get("/invoicing/status"),
        api.get("/invoicing/invoices"),
      ]);
      setStatus(s.data);
      setInvoices(i.data);
    } catch (e) {
      console.error(e);
      setError("No se pudo consultar la información de facturación.");
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);
  return (
    <ContainerPage>
      <Header>
        <div>
          <h1>
            <FileText
              size={25}
              style={{ verticalAlign: "middle", marginRight: 8 }}
            />
            Facturación ARCA
          </h1>
          <p>Comprobantes electrónicos y trazabilidad fiscal.</p>
        </div>
        <Button onClick={() => void load()}>
          <ArrowClockwise size={17} />
          Actualizar
        </Button>
      </Header>
      <Panel>
        <Header>
          <div>
            <h2 style={{ margin: 0, fontSize: "1.05rem" }}>Conexión fiscal</h2>
            <p>
              {status?.provider || "ARCA WSFEv1"} · Ambiente:{" "}
              {status?.environment || "homologación"}
            </p>
          </div>
          <Badge $ok={!!status?.ready_to_issue}>
            {status?.ready_to_issue ? "Habilitada" : "Configuración pendiente"}
          </Badge>
        </Header>
        <Grid>
          <Metric>
            <span>CUIT emisor</span>
            <strong>{status?.cuit || "Pendiente"}</strong>
          </Metric>
          <Metric>
            <span>Punto de venta</span>
            <strong>{status?.point_of_sale || "Pendiente"}</strong>
          </Metric>
          <Metric>
            <span>Certificado X.509</span>
            <strong>
              {status?.certificate_configured ? "Detectado" : "Pendiente"}
            </strong>
          </Metric>
          <Metric>
            <span>Clave privada</span>
            <strong>
              {status?.private_key_configured ? "Detectada" : "Pendiente"}
            </strong>
          </Metric>
          <Metric>
            <span>Servicio</span>
            <strong>WSFEv1</strong>
          </Metric>
          <Metric>
            <span>Emisión</span>
            <strong>
              {status?.ready_to_issue ? "Habilitada" : "Bloqueada"}
            </strong>
          </Metric>
        </Grid>
        <p style={{ marginBottom: 0, marginTop: 16 }}>
          <WarningCircle
            size={17}
            style={{ verticalAlign: "middle", marginRight: 6 }}
          />
          {status?.message || "Cargando estado de conexión..."}
        </p>
        <div
          style={{
            marginTop: 14,
            padding: 13,
            borderRadius: 10,
            background: "var(--app-canvas, #f8efe4)",
            fontSize: ".82rem",
            lineHeight: 1.65,
          }}
        >
          <strong>Variables del backend</strong>
          <br />
          <code>ARCA_CUIT</code> · <code>ARCA_POINT_OF_SALE</code> ·{" "}
          <code>ARCA_ENVIRONMENT</code> · <code>ARCA_CERT_PATH</code> ·{" "}
          <code>ARCA_KEY_PATH</code>
          <br />
          Por seguridad, el certificado y la clave privada se configuran como
          secretos del servidor y nunca se envían al navegador.
        </div>
      </Panel>
      <Panel>
        <h2 style={{ marginTop: 0, fontSize: "1.05rem" }}>
          Comprobantes registrados
        </h2>
        {error && <p role="alert">{error}</p>}
        {loading ? (
          <p>Cargando...</p>
        ) : invoices.length === 0 ? (
          <p>Todavía no hay borradores ni comprobantes registrados.</p>
        ) : (
          <TableWrap>
            <table>
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Tipo</th>
                  <th>Receptor</th>
                  <th>Concepto</th>
                  <th>Total</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((x, i) => (
                  <tr key={`${x.created_at}-${i}`}>
                    <td>{new Date(x.created_at).toLocaleString("es-AR")}</td>
                    <td>{x.voucher_type}</td>
                    <td>{x.receiver_name}</td>
                    <td>{x.concept}</td>
                    <td>
                      {x.total.toLocaleString("es-AR", {
                        style: "currency",
                        currency: "ARS",
                      })}
                    </td>
                    <td>{x.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </TableWrap>
        )}
      </Panel>
    </ContainerPage>
  );
}
