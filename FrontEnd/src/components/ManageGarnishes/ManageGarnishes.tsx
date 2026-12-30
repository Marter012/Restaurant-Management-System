import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircleIcon,
  DotsThreeVerticalIcon,
  ForkKnifeIcon,
  ListBulletsIcon,
  MagnifyingGlassIcon,
  PencilSimpleIcon,
  PlusIcon,
  SquaresFourIcon,
  XCircleIcon,
} from "@phosphor-icons/react";
import ModalForm from "../ModalForm/ModalForm.tsx";
import { useAlert } from "../context/AlertContext.tsx";
import type { Garnish } from "../../interfaces/Garnish.ts";
import {
  createGarnishAPI,
  deleteGarnishAPI,
  getGarnishesAPI,
  updateGarnishAPI,
} from "../../services/garnishService.ts";
import {
  GarnishesContainer,
  GarnishPageIntro,
  GarnishIntroCopy,
  GarnishCreateButton,
  GarnishStats,
  GarnishStat,
  GarnishStatIcon,
  GarnishTools,
  GarnishSearchWrap,
  GarnishSearch,
  GarnishSelect,
  GarnishViewToggle,
  GarnishFilterTabs,
  GarnishFilterTab,
  GarnishGrid,
  GarnishCard,
  GarnishCardHeader,
  GarnishGlyph,
  GarnishCardContent,
  GarnishStatus,
  GarnishCardMeta,
  GarnishCardFooter,
  GarnishTextButton,
  GarnishIconButton,
  GarnishActions,
  GarnishMenu,
  GarnishEmptyState,
  GarnishForm,
  GarnishSubmit,
  GarnishDangerButton,
} from "./ManageGarnishesStyles.ts";

type StatusFilter = "all" | "active" | "inactive";
type SortOrder = "az" | "za" | "recent";

const normalize = (value: string) =>
  value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const ManageGarnishes = () => {
  const { showAlert } = useAlert();
  const [garnishes, setGarnishes] = useState<Garnish[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("az");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [menuId, setMenuId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Garnish | null>(null);
  const [name, setName] = useState("");
  const [active, setActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pendingAction, setPendingAction] = useState<{
    type: "delete" | "status";
    item: Garnish;
  } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    try {
      setGarnishes(await getGarnishesAPI());
    } catch (error) {
      console.error("No se pudieron cargar las guarniciones", error);
      showAlert("No se pudieron cargar las guarniciones", "error");
    } finally {
      setLoading(false);
    }
  }, [showAlert]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuId(null);
      }
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const activeCount = garnishes.filter((item) => item.status).length;
  const inactiveCount = garnishes.length - activeCount;

  const filteredGarnishes = useMemo(() => {
    const query = normalize(search.trim());
    return garnishes
      .filter((item) => normalize(item.name).includes(query))
      .filter((item) => {
        if (statusFilter === "active") return item.status;
        if (statusFilter === "inactive") return !item.status;
        return true;
      })
      .sort((a, b) => {
        if (sortOrder === "za") return b.name.localeCompare(a.name, "es");
        if (sortOrder === "recent") return 0;
        return a.name.localeCompare(b.name, "es");
      });
  }, [garnishes, search, statusFilter, sortOrder]);

  const openCreate = () => {
    setEditing(null);
    setName("");
    setActive(true);
    setModalOpen(true);
    setMenuId(null);
  };

  const openEdit = (item: Garnish) => {
    setEditing(item);
    setName(item.name);
    setActive(item.status);
    setModalOpen(true);
    setMenuId(null);
  };

  const closeModal = () => {
    if (!saving) setModalOpen(false);
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const cleanName = name.trim().replace(/\s+/g, " ");
    if (cleanName.length < 2) {
      showAlert("Ingresá un nombre de al menos 2 caracteres", "error");
      return;
    }

    setSaving(true);
    try {
      if (editing) {
        await updateGarnishAPI(editing.id, { name: cleanName, status: active });
      } else {
        await createGarnishAPI({ name: cleanName, status: active });
      }
      showAlert(editing ? "Guarnición actualizada" : "Guarnición creada", "success");
      setModalOpen(false);
      await load();
    } catch (error: any) {
      const message = error?.response?.data?.detail || "No se pudo guardar la guarnición";
      showAlert(typeof message === "string" ? message : "No se pudo guardar la guarnición", "error");
    } finally {
      setSaving(false);
    }
  };

  const requestStatusChange = (item: Garnish) => {
    setMenuId(null);
    setPendingAction({ type: "status", item });
  };

  const requestDelete = (item: Garnish) => {
    setMenuId(null);
    setPendingAction({ type: "delete", item });
  };

  const confirmPendingAction = async () => {
    if (!pendingAction) return;
    const { item, type } = pendingAction;
    setSaving(true);
    try {
      if (type === "delete") {
        await deleteGarnishAPI(item.id);
        setGarnishes((current) => current.filter((row) => row.id !== item.id));
        showAlert("Guarnición eliminada", "success");
      } else {
        const updated = await updateGarnishAPI(item.id, { status: !item.status });
        setGarnishes((current) =>
          current.map((row) => (row.id === item.id ? updated : row)),
        );
        showAlert(updated.status ? "Guarnición activada" : "Guarnición desactivada", "success");
      }
      setPendingAction(null);
    } catch {
      showAlert(
        type === "delete"
          ? "No se pudo eliminar la guarnición"
          : "No se pudo cambiar el estado",
        "error",
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <GarnishesContainer>
      <GarnishPageIntro>
        <GarnishIntroCopy>
          <span className="eyebrow">CATÁLOGO · CONFIGURACIÓN</span>
          <h2>Administrá tus guarniciones</h2>
          <p>Organizá las opciones que pueden acompañar tus productos y pedidos.</p>
        </GarnishIntroCopy>
        <GarnishCreateButton type="button" onClick={openCreate}>
          <PlusIcon size={19} weight="bold" /> Nueva guarnición
        </GarnishCreateButton>
      </GarnishPageIntro>

      <GarnishStats>
        <GarnishStat>
          <GarnishStatIcon><ForkKnifeIcon size={21} weight="duotone" /></GarnishStatIcon>
          <div><span>Total de guarniciones</span><strong>{garnishes.length}</strong></div>
        </GarnishStat>
        <GarnishStat>
          <GarnishStatIcon $tone="success"><CheckCircleIcon size={21} weight="duotone" /></GarnishStatIcon>
          <div><span>Activas</span><strong>{activeCount}</strong></div>
        </GarnishStat>
        <GarnishStat>
          <GarnishStatIcon $tone="warning"><XCircleIcon size={21} weight="duotone" /></GarnishStatIcon>
          <div><span>Inactivas</span><strong>{inactiveCount}</strong></div>
        </GarnishStat>
      </GarnishStats>

      <GarnishTools>
        <GarnishSearchWrap>
          <MagnifyingGlassIcon size={19} />
          <GarnishSearch
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar guarniciones..."
            aria-label="Buscar guarniciones"
          />
        </GarnishSearchWrap>
        <GarnishSelect
          aria-label="Ordenar guarniciones"
          value={sortOrder}
          onChange={(event) => setSortOrder(event.target.value as SortOrder)}
        >
          <option value="az">Nombre: A-Z</option>
          <option value="za">Nombre: Z-A</option>
          <option value="recent">Orden original</option>
        </GarnishSelect>
        <GarnishViewToggle aria-label="Cambiar vista">
          <button
            type="button"
            aria-label="Vista en tarjetas"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
          ><SquaresFourIcon size={19} /></button>
          <button
            type="button"
            aria-label="Vista en lista"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
          ><ListBulletsIcon size={19} /></button>
        </GarnishViewToggle>
      </GarnishTools>

      <GarnishFilterTabs aria-label="Filtrar guarniciones">
        <GarnishFilterTab type="button" $selected={statusFilter === "all"} onClick={() => setStatusFilter("all")}>Todas <span>{garnishes.length}</span></GarnishFilterTab>
        <GarnishFilterTab type="button" $selected={statusFilter === "active"} onClick={() => setStatusFilter("active")}>Activas <span>{activeCount}</span></GarnishFilterTab>
        <GarnishFilterTab type="button" $selected={statusFilter === "inactive"} onClick={() => setStatusFilter("inactive")}>Inactivas <span>{inactiveCount}</span></GarnishFilterTab>
      </GarnishFilterTabs>

      {loading ? (
        <GarnishEmptyState><span className="loader" /><strong>Cargando guarniciones</strong><p>Estamos actualizando el catálogo.</p></GarnishEmptyState>
      ) : filteredGarnishes.length > 0 ? (
        <GarnishGrid $view={view}>
          {filteredGarnishes.map((item) => (
            <GarnishCard key={item.id} $inactive={!item.status} $view={view}>
              <GarnishCardHeader>
                <GarnishGlyph><ForkKnifeIcon size={25} weight="duotone" /></GarnishGlyph>
                <GarnishActions ref={menuId === item.id ? menuRef : undefined}>
                  <GarnishIconButton
                    type="button"
                    aria-label={`Acciones de ${item.name}`}
                    aria-expanded={menuId === item.id}
                    onClick={() => setMenuId((current) => current === item.id ? null : item.id)}
                  ><DotsThreeVerticalIcon size={21} /></GarnishIconButton>
                  {menuId === item.id && (
                    <GarnishMenu>
                      <button type="button" onClick={() => openEdit(item)}><PencilSimpleIcon size={17} /> Editar</button>
                      <button type="button" onClick={() => requestStatusChange(item)}>{item.status ? <XCircleIcon size={17} /> : <CheckCircleIcon size={17} />}{item.status ? "Desactivar" : "Activar"}</button>
                      <button type="button" className="danger" onClick={() => requestDelete(item)}>Eliminar</button>
                    </GarnishMenu>
                  )}
                </GarnishActions>
              </GarnishCardHeader>
              <GarnishCardContent>
                <div className="title-row"><h3>{item.name}</h3><GarnishStatus $active={item.status}>{item.status ? "Activa" : "Inactiva"}</GarnishStatus></div>
                <p>{item.status ? "Disponible para seleccionar en nuevas comandas." : "No disponible para nuevas comandas."}</p>
                <GarnishCardMeta><span className="dot" /> {item.status ? "Opción habilitada" : "Opción deshabilitada"}</GarnishCardMeta>
              </GarnishCardContent>
              <GarnishCardFooter>
                <GarnishTextButton type="button" onClick={() => openEdit(item)}><PencilSimpleIcon size={17} /> Editar</GarnishTextButton>
                <GarnishTextButton type="button" $tone={item.status ? "warning" : "success"} onClick={() => requestStatusChange(item)}>
                  {item.status ? <XCircleIcon size={17} /> : <CheckCircleIcon size={17} />}
                  {item.status ? "Desactivar" : "Activar"}
                </GarnishTextButton>
              </GarnishCardFooter>
            </GarnishCard>
          ))}
        </GarnishGrid>
      ) : (
        <GarnishEmptyState>
          <GarnishGlyph><ForkKnifeIcon size={27} weight="duotone" /></GarnishGlyph>
          <strong>{search ? "No encontramos resultados" : "No hay guarniciones en esta vista"}</strong>
          <p>{search ? "Probá con otro nombre o quitá los filtros aplicados." : "Creá tu primera guarnición para comenzar a organizar las opciones del catálogo."}</p>
          {search || statusFilter !== "all" ? <button type="button" onClick={() => { setSearch(""); setStatusFilter("all"); }}>Limpiar filtros</button> : <button type="button" onClick={openCreate}><PlusIcon size={17} /> Crear guarnición</button>}
        </GarnishEmptyState>
      )}

      <ModalForm
        isOpen={modalOpen}
        title={editing ? "Editar guarnición" : "Nueva guarnición"}
        description="Administrá las opciones que podrán seleccionarse al cargar productos en una comanda."
        icon={<ForkKnifeIcon />}
        onClose={closeModal}
        size="compact"
        footerActions={<GarnishSubmit type="submit" form="garnish-form" disabled={saving}>{saving ? "Guardando..." : editing ? "Guardar cambios" : "Crear guarnición"}</GarnishSubmit>}
      >
        <GarnishForm id="garnish-form" onSubmit={submit}>
          <label>Nombre de la guarnición<input autoFocus type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ej.: Papas fritas" maxLength={80} /></label>
          <label className="status"><input type="checkbox" checked={active} onChange={(event) => setActive(event.target.checked)} /><span><strong>Disponible para seleccionar</strong><small>La guarnición aparecerá como opción en nuevas comandas.</small></span></label>
        </GarnishForm>
      </ModalForm>

      <ModalForm
        isOpen={Boolean(pendingAction)}
        title={pendingAction?.type === "delete" ? "Eliminar guarnición" : pendingAction?.item.status ? "Desactivar guarnición" : "Activar guarnición"}
        description={pendingAction?.type === "delete" ? `¿Querés eliminar “${pendingAction.item.name}” del catálogo? Las comandas históricas conservarán el texto guardado.` : `¿Querés ${pendingAction?.item.status ? "desactivar" : "activar"} “${pendingAction?.item.name}”?`}
        icon={<ForkKnifeIcon />}
        onClose={() => !saving && setPendingAction(null)}
        size="compact"
        footerActions={pendingAction && (pendingAction.type === "delete"
          ? <GarnishDangerButton type="button" disabled={saving} onClick={() => void confirmPendingAction()}>{saving ? "Procesando..." : "Eliminar"}</GarnishDangerButton>
          : <GarnishSubmit type="button" disabled={saving} onClick={() => void confirmPendingAction()}>{saving ? "Procesando..." : pendingAction.item.status ? "Desactivar" : "Activar"}</GarnishSubmit>)}
      >
        <p>{pendingAction?.type === "delete" ? "La opción dejará de estar disponible para nuevas comandas. Las comandas anteriores conservarán su información." : "Esta acción modifica la disponibilidad de la opción en las nuevas comandas."}</p>
      </ModalForm>
    </GarnishesContainer>
  );
};

export default ManageGarnishes;
