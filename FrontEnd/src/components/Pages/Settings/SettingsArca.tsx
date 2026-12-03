import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowClockwiseIcon,
  CheckCircleIcon,
  FileLockIcon,
  FloppyDiskIcon,
  PlugsConnectedIcon,
  ShieldCheckIcon,
  UploadSimpleIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import {
  getInvoicingStatusAPI,
  updateArcaConfigAPI,
  uploadArcaCredentialsAPI,
  testArcaConnectionAPI,
} from "../../../services/invoicingService.ts";

type ArcaStatus = {
  provider: string;
  environment: string;
  configured: boolean;
  connection_validated: boolean;
  ready_to_issue: boolean;
  cuit: string;
  legal_name: string;
  tax_condition: string;
  point_of_sale: number;
  certificate_configured: boolean;
  private_key_configured: boolean;
  certificate_metadata?: {
    subject?: string;
    valid_until?: string;
    fingerprint_sha256?: string;
  } | null;
  last_authorized_c?: number;
  last_connection_check?: string;
  message: string;
};

type FormState = {
  cuit: string;
  legal_name: string;
  tax_condition: string;
  point_of_sale: string;
  environment: string;
};

const initialForm: FormState = {
  cuit: "",
  legal_name: "",
  tax_condition: "monotributo",
  point_of_sale: "1",
  environment: "homologacion",
};
import {
  ArcaPanel as Panel,
  ArcaIntro as Intro,
  ArcaCard as Card,
  ArcaCardHeader as CardHeader,
  ArcaBadge as Badge,
  ArcaGrid as Grid,
  ArcaField as Field,
  ArcaButton as Button,
  ArcaSecondaryButton as Secondary,
  ArcaNote as Note,
  ArcaStatusBox as StatusBox,
  ArcaFileInput as FileInput,
  ArcaActions as Actions,
  ArcaValue as Value,
} from "./SettingsArcaStyles.ts";

export default function SettingsArca() {
  const [status, setStatus] = useState<ArcaStatus | null>(null);
  const [form, setForm] = useState<FormState>(initialForm);
  const [certificate, setCertificate] = useState<File | null>(null);
  const [privateKey, setPrivateKey] = useState<File | null>(null);
  const [passphrase, setPassphrase] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [testing, setTesting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getInvoicingStatusAPI<ArcaStatus>();
      setStatus(data);
      setForm({
        cuit: data.cuit || "",
        legal_name: data.legal_name || "",
        tax_condition: data.tax_condition || "monotributo",
        point_of_sale: String(data.point_of_sale || 1),
        environment: data.environment || "homologacion",
      });
    } catch (e: any) {
      setError(
        e?.response?.data?.detail ||
          "No se pudo consultar la configuración de ARCA.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);
  const update = (key: keyof FormState, value: string) =>
    setForm((current) => ({ ...current, [key]: value }));

  const saveConfig = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setFeedback("");
    setError("");
    try {
      await updateArcaConfigAPI({
        ...form,
        point_of_sale: Number(form.point_of_sale),
      });
      setFeedback(
        "Datos fiscales guardados. Volvé a validar la conexión si modificaste el CUIT, punto de venta o ambiente.",
      );
      await load();
    } catch (e: any) {
      setError(
        e?.response?.data?.detail ||
          "No se pudieron guardar los datos fiscales.",
      );
    } finally {
      setSaving(false);
    }
  };

  const uploadFiles = async (event: FormEvent) => {
    event.preventDefault();
    if (!certificate || !privateKey) {
      setError("Seleccioná el certificado y la clave privada.");
      return;
    }
    const body = new FormData();
    body.append("certificate", certificate);
    body.append("private_key", privateKey);
    body.append("passphrase", passphrase);
    setUploading(true);
    setFeedback("");
    setError("");
    try {
      await uploadArcaCredentialsAPI(body);
      setCertificate(null);
      setPrivateKey(null);
      setPassphrase("");
      setFeedback(
        "Certificado y clave validados y guardados cifrados. El contenido no vuelve a mostrarse.",
      );
      await load();
    } catch (e: any) {
      setError(
        e?.response?.data?.detail || "No se pudieron validar los archivos.",
      );
    } finally {
      setUploading(false);
    }
  };

  const testConnection = async () => {
    setTesting(true);
    setFeedback("");
    setError("");
    try {
      const data = await testArcaConnectionAPI<{ message?: string }>();
      setFeedback(data.message || "Conexión verificada.");
      await load();
    } catch (e: any) {
      setError(e?.response?.data?.detail || "No se pudo conectar con ARCA.");
      await load();
    } finally {
      setTesting(false);
    }
  };

  const certificateChange = (
    event: ChangeEvent<HTMLInputElement>,
    setter: (file: File | null) => void,
  ) => setter(event.target.files?.[0] ?? null);
  const certificateDate = status?.certificate_metadata?.valid_until
    ? new Date(status.certificate_metadata.valid_until).toLocaleDateString(
        "es-AR",
      )
    : "Sin validar";

  return (
    <Panel>
      <Intro>
        <h2>Panel ARCA</h2>
        <p>
          Configurá los datos fiscales y las credenciales del comercio. Todo se
          administra desde esta pantalla; no necesitás modificar variables de
          entorno ni acceder al servidor.
        </p>
      </Intro>
      {loading && <Note>Consultando configuración…</Note>}
      {error && (
        <StatusBox $ok={false}>
          <WarningCircleIcon size={20} />
          <span>{error}</span>
        </StatusBox>
      )}
      {feedback && (
        <StatusBox $ok>
          <CheckCircleIcon size={20} />
          <span>{feedback}</span>
        </StatusBox>
      )}
      <Card>
        <CardHeader>
          <h3>
            <FileLockIcon size={21} /> 1. Datos fiscales del emisor
          </h3>
          <Badge $ok={!!status?.cuit && !!status?.point_of_sale}>
            {status?.cuit ? "Datos guardados" : "Pendiente"}
          </Badge>
        </CardHeader>
        <Note>
          Estos datos identifican al comercio ante ARCA. La condición fiscal
          determina qué comprobantes puede emitir el sistema.
        </Note>
        <form onSubmit={saveConfig}>
          <Grid>
            <Field>
              CUIT del emisor
              <input
                required
                inputMode="numeric"
                maxLength={11}
                value={form.cuit}
                onChange={(e) =>
                  update("cuit", e.target.value.replace(/\D/g, ""))
                }
                placeholder="11 dígitos"
              />
            </Field>
            <Field>
              Razón social
              <input
                required
                maxLength={160}
                value={form.legal_name}
                onChange={(e) => update("legal_name", e.target.value)}
                placeholder="Nombre fiscal del comercio"
              />
            </Field>
            <Field>
              Condición frente al IVA
              <select
                value={form.tax_condition}
                onChange={(e) => update("tax_condition", e.target.value)}
              >
                <option value="monotributo">Monotributo</option>
                <option value="responsable_inscripto">
                  Responsable inscripto
                </option>
                <option value="exento">Exento</option>
              </select>
            </Field>
            <Field>
              Punto de venta
              <input
                required
                type="number"
                min="1"
                max="99999"
                value={form.point_of_sale}
                onChange={(e) => update("point_of_sale", e.target.value)}
              />
            </Field>
            <Field>
              Ambiente
              <select
                value={form.environment}
                onChange={(e) => update("environment", e.target.value)}
              >
                <option value="homologacion">Homologación · pruebas</option>
                <option value="produccion">
                  Producción · comprobantes reales
                </option>
              </select>
            </Field>
          </Grid>
          <Actions>
            <Button
              type="submit"
              disabled={
                saving ||
                form.cuit.length !== 11 ||
                !form.legal_name.trim() ||
                Number(form.point_of_sale) < 1
              }
            >
              <FloppyDiskIcon size={18} />
              {saving ? "Guardando…" : "Guardar datos fiscales"}
            </Button>
          </Actions>
        </form>
      </Card>
      <Card>
        <CardHeader>
          <h3>
            <ShieldCheckIcon size={21} /> 2. Certificado y clave privada
          </h3>
          <Badge
            $ok={
              !!status?.certificate_configured &&
              !!status?.private_key_configured
            }
          >
            {status?.certificate_configured && status?.private_key_configured
              ? "Archivos guardados"
              : "Carga pendiente"}
          </Badge>
        </CardHeader>
        <Note>
          Subí el certificado X.509 y la clave privada que ARCA emitió para este
          servicio. El backend comprueba que formen un par, valida la vigencia y
          los cifra con AES-256-GCM antes de guardarlos.
        </Note>
        <form onSubmit={uploadFiles}>
          <Grid>
            <FileInput>
              Certificado (.crt / .pem)
              <input
                type="file"
                accept=".crt,.pem,.cer"
                onChange={(e) => certificateChange(e, setCertificate)}
              />
              {certificate?.name || "Seleccionar certificado"}
            </FileInput>
            <FileInput>
              Clave privada (.key / .pem)
              <input
                type="file"
                accept=".key,.pem"
                onChange={(e) => certificateChange(e, setPrivateKey)}
              />
              {privateKey?.name || "Seleccionar clave privada"}
            </FileInput>
          </Grid>
          <Field>
            Contraseña de la clave (si tiene)
            <input
              type="password"
              autoComplete="new-password"
              value={passphrase}
              onChange={(e) => setPassphrase(e.target.value)}
              placeholder="Se cifra y no se vuelve a mostrar"
            />
          </Field>
          <Actions>
            <Button
              type="submit"
              disabled={uploading || !certificate || !privateKey}
            >
              <UploadSimpleIcon size={18} />
              {uploading
                ? "Validando y cifrando…"
                : "Validar y guardar archivos"}
            </Button>
          </Actions>
        </form>
        {status?.certificate_metadata && (
          <Grid>
            <Value>
              <span>Certificado</span>
              <strong>
                {status.certificate_metadata.subject || "Validado"}
              </strong>
            </Value>
            <Value>
              <span>Vencimiento</span>
              <strong>{certificateDate}</strong>
            </Value>
            <Value>
              <span>Huella SHA-256</span>
              <strong>
                {status.certificate_metadata.fingerprint_sha256 || "—"}
              </strong>
            </Value>
          </Grid>
        )}
      </Card>
      <Card>
        <CardHeader>
          <h3>
            <PlugsConnectedIcon size={21} /> 3. Validar conexión con ARCA
          </h3>
          <Badge $ok={!!status?.connection_validated}>
            {status?.connection_validated
              ? "Conexión verificada"
              : "Sin validar"}
          </Badge>
        </CardHeader>
        <Note>
          La prueba solicita un ticket de acceso a WSAA y consulta el último
          comprobante C autorizado en WSFEv1. Esto verifica autenticación y
          comunicación con el servicio.
        </Note>
        <StatusBox $ok={!!status?.connection_validated}>
          {status?.connection_validated ? (
            <CheckCircleIcon size={20} />
          ) : (
            <WarningCircleIcon size={20} />
          )}
          <span>
            {status?.message ||
              "Guardá los datos y las credenciales para habilitar la prueba."}
          </span>
        </StatusBox>
        <Grid>
          <Value>
            <span>WSAA / autenticación</span>
            <strong>
              {status?.connection_validated ? "Verificada" : "Pendiente"}
            </strong>
          </Value>
          <Value>
            <span>WSFEv1 / servicio</span>
            <strong>
              {status?.connection_validated ? "Respondió" : "Pendiente"}
            </strong>
          </Value>
          <Value>
            <span>Último comprobante C</span>
            <strong>{status?.last_authorized_c ?? "Sin consultar"}</strong>
          </Value>
          <Value>
            <span>Última validación</span>
            <strong>
              {status?.last_connection_check
                ? new Date(status.last_connection_check).toLocaleString("es-AR")
                : "Nunca"}
            </strong>
          </Value>
        </Grid>
        <Actions>
          <Button
            type="button"
            onClick={() => void testConnection()}
            disabled={testing || !status?.configured}
          >
            <PlugsConnectedIcon size={18} />
            {testing ? "Conectando…" : "Validar conexión"}
          </Button>
          <Secondary
            type="button"
            onClick={() => void load()}
            disabled={loading}
          >
            <ArrowClockwiseIcon size={18} />
            Actualizar estado
          </Secondary>
        </Actions>
      </Card>
      <StatusBox $ok={false}>
        <WarningCircleIcon size={20} />
        <span>
          Importante: la conexión validada no equivale todavía a tener
          habilitada la emisión. La autorización FECAESolicitar y las reglas
          fiscales para cada tipo de comprobante deben completarse y probarse en
          homologación antes de habilitar producción. No se generan CAE
          ficticios.
        </span>
      </StatusBox>
    </Panel>
  );
}
