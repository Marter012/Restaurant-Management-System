import { useCallback, useEffect, useRef, useState } from "react";
import { DotsThreeVerticalIcon, ForkKnifeIcon, PlusIcon, PencilSimpleIcon } from "@phosphor-icons/react";
import ModalForm from "../ModalForm/ModalForm.tsx";
import { useAlert } from "../context/AlertContext.tsx";
import type { Garnish } from "../../interfaces/Garnish.ts";
import { createGarnishAPI, deleteGarnishAPI, getGarnishesAPI, updateGarnishAPI } from "../../services/garnishService.ts";
import {
  GarnishesContainer, GarnishToolbar, GarnishSearch, GarnishCreateButton,
  GarnishStats, GarnishStat, GarnishGrid, GarnishCard, GarnishGlyph,
  GarnishCardContent, GarnishActions, GarnishMenu, GarnishForm, GarnishSubmit, GarnishDangerButton,
} from "./ManageGarnishesStyles.ts";

const ManageGarnishes = () => {
  const { showAlert } = useAlert();
  const [garnishes, setGarnishes] = useState<Garnish[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [menuId, setMenuId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Garnish | null>(null);
  const [name, setName] = useState("");
  const [active, setActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pendingAction, setPendingAction] = useState<{ type: "delete" | "status"; item: Garnish } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const load = useCallback(async () => {
    try { setGarnishes(await getGarnishesAPI()); }
    catch (error) { console.error("No se pudieron cargar las guarniciones", error); showAlert("No se pudieron cargar las guarniciones", "error"); }
    finally { setLoading(false); }
  }, [showAlert]);

  useEffect(() => { void load(); }, [load]);
  useEffect(() => {
    const close = (event: MouseEvent) => { if (menuRef.current && !menuRef.current.contains(event.target as Node)) setMenuId(null); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const openCreate = () => { setEditing(null); setName(""); setActive(true); setModalOpen(true); setMenuId(null); };
  const openEdit = (item: Garnish) => { setEditing(item); setName(item.name); setActive(item.status); setModalOpen(true); setMenuId(null); };
  const closeModal = () => { if (!saving) setModalOpen(false); };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const cleanName = name.trim().replace(/\s+/g, " ");
    if (cleanName.length < 2) { showAlert("Ingresá un nombre de al menos 2 caracteres", "error"); return; }
    setSaving(true);
    try {
      if (editing) await updateGarnishAPI(editing.id, { name: cleanName, status: active });
      else await createGarnishAPI({ name: cleanName, status: active });
      showAlert(editing ? "Guarnición actualizada" : "Guarnición creada", "success");
      setModalOpen(false);
      await load();
    } catch (error: any) {
      const message = error?.response?.data?.detail || "No se pudo guardar la guarnición";
      showAlert(typeof message === "string" ? message : "No se pudo guardar la guarnición", "error");
    } finally { setSaving(false); }
  };

  const requestStatusChange = (item: Garnish) => { setMenuId(null); setPendingAction({ type: "status", item }); };

  const requestDelete = (item: Garnish) => { setMenuId(null); setPendingAction({ type: "delete", item }); };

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
        setGarnishes((current) => current.map((row) => row.id === item.id ? updated : row));
        showAlert(updated.status ? "Guarnición activada" : "Guarnición desactivada", "success");
      }
      setPendingAction(null);
    } catch {
      showAlert(type === "delete" ? "No se pudo eliminar la guarnición" : "No se pudo cambiar el estado", "error");
    } finally { setSaving(false); }
  };

  const normalizedSearch = search.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const filtered = garnishes.filter((item) => item.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes(normalizedSearch));
  const activeCount = garnishes.filter((item) => item.status).length;

  return (
    <GarnishesContainer>
      <GarnishToolbar>
        <GarnishSearch value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar guarniciones..." aria-label="Buscar guarniciones" />
        <GarnishCreateButton type="button" onClick={openCreate}><PlusIcon size={19} /> Nueva guarnición</GarnishCreateButton>
      </GarnishToolbar>

      <GarnishStats>
        <GarnishStat><span>Total de guarniciones</span><strong>{garnishes.length}</strong></GarnishStat>
        <GarnishStat><span>Activas</span><strong>{activeCount}</strong></GarnishStat>
        <GarnishStat><span>Inactivas</span><strong>{garnishes.length - activeCount}</strong></GarnishStat>
      </GarnishStats>

      {loading ? <p>Cargando guarniciones...</p> : filtered.length ? (
        <GarnishGrid>
          {filtered.map((item) => (
            <GarnishCard key={item.id} $inactive={!item.status}>
              <GarnishGlyph><ForkKnifeIcon weight="duotone" /></GarnishGlyph>
              <GarnishCardContent><strong>{item.name}</strong><span>{item.status ? "● Activa" : "● Inactiva"}</span></GarnishCardContent>
              <GarnishActions ref={menuId === item.id ? menuRef : undefined}>
                <button type="button" aria-label={`Acciones de ${item.name}`} aria-expanded={menuId === item.id} onClick={() => setMenuId((current) => current === item.id ? null : item.id)}><DotsThreeVerticalIcon size={20} /></button>
                {menuId === item.id && <GarnishMenu>
                  <button type="button" onClick={() => openEdit(item)}><PencilSimpleIcon /> Editar</button>
                  <button type="button" onClick={() => requestStatusChange(item)}>{item.status ? "Desactivar" : "Activar"}</button>
                  <button type="button" className="danger" onClick={() => requestDelete(item)}>Eliminar</button>
                </GarnishMenu>}
              </GarnishActions>
            </GarnishCard>
          ))}
        </GarnishGrid>
      ) : <p>{search ? "No se encontraron guarniciones." : "Todavía no hay guarniciones. Creá la primera para que pueda seleccionarse en las comandas."}</p>}

      <ModalForm isOpen={modalOpen} title={editing ? "Editar guarnición" : "Nueva guarnición"} description="Administrá las opciones que podrán seleccionarse al cargar productos en una comanda." icon={<ForkKnifeIcon />} onClose={closeModal} size="compact" footerActions={<GarnishSubmit type="submit" form="garnish-form" disabled={saving}>{saving ? "Guardando..." : editing ? "Guardar cambios" : "Crear guarnición"}</GarnishSubmit>}>
        <GarnishForm id="garnish-form" onSubmit={submit}>
          <label>Nombre de la guarnición<input autoFocus type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Ej.: Papas fritas" maxLength={80} /></label>
          <label className="status"><input type="checkbox" checked={active} onChange={(event) => setActive(event.target.checked)} /> Disponible para seleccionar en comandas</label>
        </GarnishForm>
      </ModalForm>

      <ModalForm
        isOpen={Boolean(pendingAction)}
        title={pendingAction?.type === "delete" ? "Eliminar guarnición" : pendingAction?.item.status ? "Desactivar guarnición" : "Activar guarnición"}
        description={pendingAction?.type === "delete" ? `¿Querés eliminar “${pendingAction.item.name}” del catálogo? Las comandas históricas conservarán el texto guardado.` : `¿Querés ${pendingAction?.item.status ? "desactivar" : "activar"} “${pendingAction?.item.name}”?`}
        icon={<ForkKnifeIcon />}
        onClose={() => !saving && setPendingAction(null)}
        size="compact"
        footerActions={pendingAction && (pendingAction.type === "delete" ? <GarnishDangerButton type="button" disabled={saving} onClick={() => void confirmPendingAction()}>{saving ? "Procesando..." : "Eliminar"}</GarnishDangerButton> : <GarnishSubmit type="button" disabled={saving} onClick={() => void confirmPendingAction()}>{saving ? "Procesando..." : pendingAction.item.status ? "Desactivar" : "Activar"}</GarnishSubmit>)}
      >
        <p>{pendingAction?.type === "delete" ? "La opción dejará de estar disponible para nuevas comandas. Las comandas anteriores conservarán su información." : "Esta acción modifica la disponibilidad de la opción en las nuevas comandas."}</p>
      </ModalForm>
    </GarnishesContainer>
  );
};

export default ManageGarnishes;
