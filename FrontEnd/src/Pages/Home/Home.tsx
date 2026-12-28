import { useEffect, useMemo, useState } from "react";
import {
  ArrowRightIcon,
  BellRingingIcon,
  CalendarBlankIcon,
  CashRegisterIcon,
  CheckCircleIcon,
  ClipboardTextIcon,
  ClockCounterClockwiseIcon,
  CubeIcon,
  MoonIcon,
  PackageIcon,
  PlusIcon,
  ShoppingCartIcon,
  SunIcon,
  TagIcon,
  TicketIcon,
  TrendUpIcon,
  WarningCircleIcon,
  ChartLineUpIcon,
  StorefrontIcon,
  StackIcon,
} from "@phosphor-icons/react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/store.ts";
import ModalForm from "../../components/ModalForm/ModalForm.tsx";
import { getMe, type User } from "../../services/authService.ts";
import { api } from "../../services/api.ts";
import { selectShift } from "../../store/slices/daySelectedSlice.ts";
import { ContainerPage } from "../PageStyles.ts";
import HomeHeroBanner from "./HomeHeroBanner.png";
import {
  HomeShell,
  TopBar,
  Breadcrumb,
  BreadcrumbBrand,
  TopTools,
  DatePill,
  IconButton,
  NotificationDot,
  TopAvatar,
  WelcomeHeader,
  Eyebrow,
  WelcomeTitle,
  WelcomeDescription,
  WelcomeActions,
  ShiftButton,
  PrimaryButton,
  HeroBanner,
  HeroContent,
  HeroEyebrow,
  HeroTitle,
  HeroDescription,
  HeroAction,
  HeroStatus,
  LiveDot,
  StatsGrid,
  StatCard,
  StatIcon,
  StatContent,
  StatLabel,
  StatValue,
  StatFoot,
  Trend,
  WarningText,
  DashboardGrid,
  Panel,
  PanelHeader,
  PanelHeading,
  PanelTitle,
  PanelSubtitle,
  PanelAction,
  ChartLegend,
  ChartLegendDot,
  SalesChart,
  ChartAxis,
  ChartPlot,
  ChartSvg,
  ChartGridLine,
  ChartArea,
  ChartLine,
  ChartPoint,
  ChartLabels,
  ChartLabel,
  ActivityList,
  ActivityItem,
  ActivityIcon,
  ActivityCopy,
  ActivityTitle,
  ActivityDescription,
  ActivityTime,
  EmptyState,
  LowerGrid,
  OrdersTableWrap,
  OrdersTable,
  OrderNumber,
  OrderStatus,
  QuickGrid,
  QuickButton,
  QuickIcon,
  QuickCopy,
  ActivityModalContent,
  ActivityListModal,
  ActivityRow,
} from "./HomeStyles.ts";

type ActivityEntry = {
  id: string;
  actor_username: string;
  action: string;
  resource: string;
  details: string;
  created_at: string;
};

type ActivityTone = "orders" | "cash" | "promotions" | "products" | "default";

const currency = (value: number) =>
  value.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  });

const localDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getGreeting = (date: Date) => {
  const hour = date.getHours();
  if (hour < 12) return "Buen día";
  if (hour < 19) return "Buenas tardes";
  return "Buenas noches";
};

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [user, setUser] = useState<User | null>(null);
  const [showActivity, setShowActivity] = useState(false);
  const [activity, setActivity] = useState<ActivityEntry[]>([]);
  const [currentTime, setCurrentTime] = useState(() => new Date());

  const selectedDay = useSelector((state: RootState) => state.daySelected.day);
  const selectedShift = useSelector((state: RootState) => state.daySelected.shift);
  const orders = useSelector((state: RootState) => state.orders.orders);
  const products = useSelector((state: RootState) => state.products.products);
  const cashRegisters = useSelector((state: RootState) => state.cashRegister.cashRegister);
  const establishmentName = useSelector((state: RootState) => state.establishment.name);

  const dashboardDay = selectedDay || localDateKey(currentTime);
  const isAdmin = user?.role === "admin";
  const username = user?.username || "Usuario";
  const firstName = username.trim().split(/\s+/)[0] || "Usuario";
  const initials = username.trim().split(/\s+/).slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase()).join("") || "U";

  useEffect(() => {
    let mounted = true;
    void getMe().then((currentUser) => {
      if (mounted) setUser(currentUser);
    }).catch((error) => console.error("Error obteniendo información del usuario:", error));
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => setCurrentTime(new Date()), 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    let mounted = true;
    void api.get("/audit/").then((response) => {
      if (mounted) setActivity(Array.isArray(response.data) ? response.data : []);
    }).catch(() => {
      if (mounted) setActivity([]);
    });
    return () => { mounted = false; };
  }, [isAdmin]);

  const selectedCashRegister = useMemo(() => cashRegisters.find((cashRegister) => {
    const cashDate = cashRegister.date?.slice(0, 10) || cashRegister.opened_at?.slice(0, 10) || "";
    return cashDate === dashboardDay && cashRegister.shift === selectedShift;
  }), [cashRegisters, dashboardDay, selectedShift]);

  const dayOrders = useMemo(() => orders.filter((order) =>
    order.created_at?.slice(0, 10) === dashboardDay &&
    order.cash_register_id === selectedCashRegister?.id &&
    order.status !== false && order.status_payment === "paid"
  ), [orders, dashboardDay, selectedCashRegister]);

  const daySales = useMemo(() => dayOrders.reduce(
    (total, order) => total + Number(order.total_price || 0), 0
  ), [dayOrders]);

  const activeProducts = useMemo(() => products.filter((product) => product.status === true), [products]);
  const lowStockProducts = useMemo(
    () => activeProducts.filter((product) => Number(product.quantity) <= 5),
    [activeProducts],
  );
  const averageTicket = dayOrders.length ? daySales / dayOrders.length : 0;
  const cashIsOpen = selectedCashRegister?.status_cash_register === "open";
  const onlinePending = orders.filter((order) =>
    order.source === "online" && order.status !== false &&
    order.status_payment !== "paid" && order.status_payment !== "cancelled"
  ).length;

  const salesByDay = useMemo(() => Array.from({ length: 7 }, (_, index) => {
    const date = new Date(`${dashboardDay}T12:00:00`);
    date.setDate(date.getDate() - (6 - index));
    const dateKey = localDateKey(date);
    const total = orders.filter((order) =>
      order.created_at?.slice(0, 10) === dateKey &&
      order.status !== false && order.status_payment === "paid"
    ).reduce((sum, order) => sum + Number(order.total_price || 0), 0);
    return {
      dateKey,
      label: date.toLocaleDateString("es-AR", { weekday: "short" }).replace(".", ""),
      total,
      isSelectedDay: dateKey === dashboardDay,
    };
  }), [orders, dashboardDay]);

  const maxSales = Math.max(...salesByDay.map((item) => item.total), 1);
  const chartPoints = salesByDay.map((item, index) => ({
    x: 34 + index * 98,
    y: 142 - (item.total / maxSales) * 112,
    ...item,
  }));
  const chartLine = chartPoints.map((point, index) =>
    `${index === 0 ? "M" : "L"}${point.x},${point.y}`
  ).join(" ");
  const chartArea = `${chartLine} L622,154 L34,154 Z`;

  const latestOrders = useMemo(() => {
    const shiftOrders = orders.filter((order) =>
      order.created_at?.slice(0, 10) === dashboardDay && order.status !== false &&
      (!selectedCashRegister?.id || order.cash_register_id === selectedCashRegister.id)
    );
    const needsAttention = shiftOrders.filter((order) =>
      order.status_payment !== "paid" && order.status_payment !== "cancelled"
    );
    return [...(needsAttention.length ? needsAttention : shiftOrders)]
      .sort((a, b) => new Date(b.created_at || "").getTime() - new Date(a.created_at || "").getTime())
      .slice(0, 4);
  }, [orders, dashboardDay, selectedCashRegister]);

  const filteredActivity = useMemo(() => activity.filter((entry) =>
    Boolean(entry.created_at) && entry.created_at.slice(0, 10) === dashboardDay
  ).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()), [activity, dashboardDay]);

  const translateAudit = (value: string): string => {
    const translations: Record<string, string> = {
      create: "creó", created: "creó", update: "modificó", updated: "modificó",
      delete: "eliminó", deleted: "eliminó", login: "inició sesión", logout: "cerró sesión",
      open: "abrió", opened: "abrió", close: "cerró", closed: "cerró", cancel: "canceló",
      print: "imprimió", product: "producto", products: "productos", order: "comanda",
      orders: "comandas", cash_register: "caja", cash_movement: "movimiento de caja",
      user: "usuario", users: "usuarios", promotion: "promoción", promotions: "promociones",
      setting: "configuración", settings: "configuración",
    };
    return translations[value.toLowerCase()] ?? value.replaceAll("_", " ");
  };

  const translateAuditResource = (resource: string) => {
    const translations: Record<string, string> = {
      product: "producto", products: "productos", order: "comanda", orders: "comandas",
      cash_register: "caja", cash_movement: "movimiento de caja", user: "usuario",
      users: "usuarios", promotion: "promoción", promotions: "promociones",
      setting: "configuración", settings: "configuración",
    };
    return translations[resource.toLowerCase()] ?? resource.replaceAll("_", " ");
  };

  const getActivityTone = (resource: string): ActivityTone => {
    const normalized = resource.toLowerCase();
    if (normalized.includes("order")) return "orders";
    if (normalized.includes("cash")) return "cash";
    if (normalized.includes("promotion")) return "promotions";
    if (normalized.includes("product")) return "products";
    return "default";
  };

  const activityItems = isAdmin && filteredActivity.length > 0
    ? filteredActivity.slice(0, 4).map((entry) => ({
      id: entry.id,
      title: `${entry.actor_username || "Usuario"} ${translateAudit(entry.action)} ${translateAuditResource(entry.resource)}`,
      description: entry.details || "Actividad registrada en el sistema.",
      time: entry.created_at,
      tone: getActivityTone(entry.resource),
    }))
    : latestOrders.map((order) => ({
      id: order.id,
      title: `Comanda #${order.order_number ?? order.id.slice(-4)} ${order.status_payment === "paid" ? "cobrada" : "pendiente"}`,
      description: `${order.customer_name || "Mostrador"} · ${currency(Number(order.total_price || 0))}`,
      time: order.created_at || "",
      tone: "orders" as ActivityTone,
    }));

  const activityIcon = (tone: ActivityTone) => {
    if (tone === "orders") return <ShoppingCartIcon />;
    if (tone === "cash") return <CashRegisterIcon />;
    if (tone === "promotions") return <TagIcon />;
    if (tone === "products") return <PackageIcon />;
    return <ClockCounterClockwiseIcon />;
  };

  const date = new Date(`${dashboardDay}T12:00:00`);
  const dateLabel = date.toLocaleDateString("es-AR", {
    day: "2-digit", month: "short", year: "numeric",
  }).replaceAll(".", "");
  const fullDateLabel = date.toLocaleDateString("es-AR", {
    weekday: "long", day: "numeric", month: "long",
  });
  const shiftLabel = selectedShift === "morning" ? "Turno mañana" : "Turno noche";

  const handleNewOrder = () => navigate("/orders", { state: { newOrder: true } });
  const toggleShift = () => dispatch(selectShift(selectedShift === "morning" ? "night" : "morning"));

  return (
    <ContainerPage>
      <HomeShell>
        <TopBar>
          <Breadcrumb>
            <BreadcrumbBrand><StorefrontIcon /><span>{establishmentName || "Boutique de Sabores"}</span></BreadcrumbBrand>
            <span aria-hidden="true">/</span>
            <strong>Inicio</strong>
          </Breadcrumb>
          <TopTools>
            <DatePill><CalendarBlankIcon /><span>{dateLabel}</span></DatePill>
            <IconButton type="button" aria-label="Ver notificaciones" onClick={() => navigate("/notifications")}>
              <BellRingingIcon />
              {onlinePending > 0 && <NotificationDot />}
            </IconButton>
            <TopAvatar title={username}>{initials}</TopAvatar>
          </TopTools>
        </TopBar>

        <WelcomeHeader>
          <div>
            <Eyebrow>{fullDateLabel}</Eyebrow>
            <WelcomeTitle>{getGreeting(currentTime)}, {firstName} <span aria-hidden="true">☀️</span></WelcomeTitle>
            <WelcomeDescription>Tu resumen operativo está listo. Esto es lo que pasa en el local hoy.</WelcomeDescription>
          </div>
          <WelcomeActions>
            <ShiftButton type="button" onClick={toggleShift}>
              {selectedShift === "morning" ? <SunIcon /> : <MoonIcon />}{shiftLabel}
            </ShiftButton>
            <PrimaryButton type="button" onClick={handleNewOrder}><PlusIcon />Nueva comanda</PrimaryButton>
          </WelcomeActions>
        </WelcomeHeader>

        <HeroBanner $image={HomeHeroBanner}>
          <HeroContent>
            <HeroEyebrow>Tu negocio, en un vistazo</HeroEyebrow>
            <HeroTitle>El aroma de un buen día de ventas.</HeroTitle>
            <HeroDescription>
              {onlinePending > 0
                ? `Tenés ${onlinePending} pedido${onlinePending === 1 ? "" : "s"} online esperando revisión.`
                : "Consultá el movimiento de tu local y mantené todo bajo control."}
            </HeroDescription>
            <HeroAction type="button" onClick={() => navigate("/orders/online-orders")}>
              Ver pedidos online <ArrowRightIcon />
            </HeroAction>
          </HeroContent>
          <HeroStatus>
            <LiveDot $open={Boolean(cashIsOpen)} />
            {cashIsOpen ? "Local abierto · Caja del turno activa" : "Caja cerrada · Sin turno activo"}
          </HeroStatus>
        </HeroBanner>

        <StatsGrid>
          <StatCard>
            <StatIcon $tone="sales"><TrendUpIcon /></StatIcon>
            <StatContent><StatLabel>Ventas del turno</StatLabel><StatValue>{currency(daySales)}</StatValue><StatFoot>Comandas cobradas</StatFoot></StatContent>
          </StatCard>
          <StatCard>
            <StatIcon $tone="orders"><ClipboardTextIcon /></StatIcon>
            <StatContent><StatLabel>Comandas pagadas</StatLabel><StatValue>{dayOrders.length}</StatValue><StatFoot><Trend><CheckCircleIcon />Registradas en el turno</Trend></StatFoot></StatContent>
          </StatCard>
          <StatCard>
            <StatIcon $tone="ticket"><TicketIcon /></StatIcon>
            <StatContent><StatLabel>Ticket promedio</StatLabel><StatValue>{currency(averageTicket)}</StatValue><StatFoot>Promedio por comanda</StatFoot></StatContent>
          </StatCard>
          <StatCard>
            <StatIcon $tone="products"><CubeIcon /></StatIcon>
            <StatContent>
              <StatLabel>Productos activos</StatLabel><StatValue>{activeProducts.length}</StatValue>
              <StatFoot>
                {lowStockProducts.length > 0
                  ? <WarningText><WarningCircleIcon />{lowStockProducts.length} con stock bajo</WarningText>
                  : <Trend><CheckCircleIcon />Stock controlado</Trend>}
                <button type="button" onClick={() => navigate("/products")}>Revisar <ArrowRightIcon /></button>
              </StatFoot>
            </StatContent>
          </StatCard>
        </StatsGrid>

        <DashboardGrid>
          <Panel>
            <PanelHeader>
              <PanelHeading><PanelTitle><ChartLineUpIcon />Ritmo de ventas</PanelTitle><PanelSubtitle>Ingresos por día · últimos 7 días</PanelSubtitle></PanelHeading>
              <ChartLegend><ChartLegendDot />Ventas</ChartLegend>
            </PanelHeader>
            <SalesChart>
              <ChartAxis>
                {[maxSales, maxSales * 0.75, maxSales * 0.5, maxSales * 0.25, 0].map((value, index) => (
                  <span key={index}>{Math.round(value).toLocaleString("es-AR")}</span>
                ))}
              </ChartAxis>
              <ChartPlot>
                <ChartSvg viewBox="0 0 656 170" preserveAspectRatio="none" role="img" aria-label="Ventas de los últimos siete días">
                  {[30, 58, 86, 114, 142].map((y) => <ChartGridLine key={y} x1="0" y1={y} x2="656" y2={y} />)}
                  <ChartArea d={chartArea} />
                  <ChartLine d={chartLine} />
                  {chartPoints.map((point) => <ChartPoint key={point.dateKey} cx={point.x} cy={point.y} $selected={point.isSelectedDay} />)}
                </ChartSvg>
                <ChartLabels>
                  {salesByDay.map((item) => <ChartLabel key={item.dateKey} $selected={item.isSelectedDay}>{item.label}</ChartLabel>)}
                </ChartLabels>
              </ChartPlot>
            </SalesChart>
          </Panel>

          <Panel>
            <PanelHeader>
              <PanelHeading><PanelTitle><ClockCounterClockwiseIcon />Actividad reciente</PanelTitle><PanelSubtitle>Lo último que pasó en el negocio</PanelSubtitle></PanelHeading>
              <PanelAction type="button" onClick={() => isAdmin ? setShowActivity(true) : navigate("/orders")}>Ver todo <ArrowRightIcon /></PanelAction>
            </PanelHeader>
            <ActivityList>
              {activityItems.length ? activityItems.map((item) => (
                <ActivityItem key={item.id}>
                  <ActivityIcon $tone={item.tone}>{activityIcon(item.tone)}</ActivityIcon>
                  <ActivityCopy><ActivityTitle>{item.title}</ActivityTitle><ActivityDescription>{item.description}</ActivityDescription></ActivityCopy>
                  <ActivityTime>{item.time ? new Date(item.time).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" }) : "—"}</ActivityTime>
                </ActivityItem>
              )) : <EmptyState><ClockCounterClockwiseIcon /><span>No hay actividad registrada para esta fecha.</span></EmptyState>}
            </ActivityList>
          </Panel>
        </DashboardGrid>

        <LowerGrid>
          <Panel>
            <PanelHeader>
              <PanelHeading><PanelTitle><ShoppingCartIcon />Pedidos para seguir</PanelTitle><PanelSubtitle>Comandas que necesitan atención</PanelSubtitle></PanelHeading>
              <PanelAction type="button" onClick={() => navigate("/orders")}>Ir a comandas <ArrowRightIcon /></PanelAction>
            </PanelHeader>
            <OrdersTableWrap>
              <OrdersTable>
                <thead><tr><th>Pedido</th><th>Cliente / origen</th><th>Hora</th><th>Estado</th></tr></thead>
                <tbody>
                  {latestOrders.length ? latestOrders.map((order) => (
                    <tr key={order.id}>
                      <td><OrderNumber>#{order.order_number ?? order.id.slice(-4)}</OrderNumber></td>
                      <td>{order.customer_name || (order.source === "online" ? "Tienda online" : "Mostrador")}</td>
                      <td>{order.created_at ? new Date(order.created_at).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" }) : "—"}</td>
                      <td><OrderStatus $paid={order.status_payment === "paid"}>{order.status_payment === "paid" ? "Pagada" : order.status_payment === "partially_paid" ? "Parcial" : "Pendiente"}</OrderStatus></td>
                    </tr>
                  )) : <tr><td colSpan={4}><EmptyState><ShoppingCartIcon /><span>No hay pedidos para mostrar en este turno.</span></EmptyState></td></tr>}
                </tbody>
              </OrdersTable>
            </OrdersTableWrap>
          </Panel>

          <Panel>
            <PanelHeader><PanelHeading><PanelTitle><StackIcon />Accesos rápidos</PanelTitle><PanelSubtitle>Atajos para las tareas frecuentes</PanelSubtitle></PanelHeading></PanelHeader>
            <QuickGrid>
              <QuickButton type="button" onClick={handleNewOrder}><QuickIcon><ShoppingCartIcon /></QuickIcon><QuickCopy><strong>Nueva comanda</strong><small>Registrar venta presencial</small></QuickCopy><ArrowRightIcon /></QuickButton>
              <QuickButton type="button" onClick={() => navigate("/products")}><QuickIcon><PackageIcon /></QuickIcon><QuickCopy><strong>Agregar producto</strong><small>Ampliar el catálogo</small></QuickCopy><ArrowRightIcon /></QuickButton>
              <QuickButton type="button" onClick={() => navigate("/products")}><QuickIcon><StackIcon /></QuickIcon><QuickCopy><strong>Actualizar stock</strong><small>Registrar movimiento</small></QuickCopy><ArrowRightIcon /></QuickButton>
              <QuickButton type="button" onClick={() => navigate("/promotions")}><QuickIcon><TagIcon /></QuickIcon><QuickCopy><strong>Crear una oferta</strong><small>Promocionar un combo</small></QuickCopy><ArrowRightIcon /></QuickButton>
            </QuickGrid>
          </Panel>
        </LowerGrid>
      </HomeShell>

      {isAdmin && (
        <ModalForm isOpen={showActivity} title={`Actividad del ${dashboardDay}`} onClose={() => setShowActivity(false)} scroll="false">
          <ActivityModalContent>
            <ActivityListModal>
              {filteredActivity.length ? filteredActivity.map((entry) => (
                <ActivityRow key={entry.id}><strong>{entry.actor_username || "Usuario"}</strong><span>{translateAudit(entry.action)} {translateAuditResource(entry.resource)}{entry.details ? ` · ${entry.details}` : ""}</span><time>{new Date(entry.created_at).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" })}</time></ActivityRow>
              )) : <EmptyState>No hay actividad registrada para esta fecha.</EmptyState>}
            </ActivityListModal>
          </ActivityModalContent>
        </ModalForm>
      )}
    </ContainerPage>
  );
};

export default Home;
