import { useEffect, useMemo, useRef, useState, type FocusEvent } from "react";
import ModalForm from "../../ModalForm/ModalForm.tsx";
import {
  WarningIcon
} from "@phosphor-icons/react";
import { Formik, Form, Field, FieldArray, useFormikContext } from "formik";
import { useDispatch, useSelector } from "react-redux";
import {
  ImageIcon,
  PlusIcon,
  TrashIcon,
  CheckIcon,
  MinusIcon,
  TagIcon,
  CubeIcon,
  StackIcon,
  ForkKnifeIcon,
  CoffeeIcon,
  TextAlignLeftIcon,
  SquaresFourIcon
} from "@phosphor-icons/react";

import { PromotionFormTemplate } from "./PromotionFormStyles.ts";

import type { AppDispatch, RootState } from "../../../store/store.ts";
import type { PromotionFormProps } from "../../../interfaces/Promotion.ts";
import {
  addPromotion,
  updatePromotion,
} from "../../../store/slices/promotionSlice.ts";
import {
  createPromotionAPI,
  updatePromotionAPI,
} from "../../../services/promotionService.ts";
import {
  getPromotionInitialValues,
  PromotionSchema,
} from "../../Schemas/PromotionSchema.tsx";
import { getAxiosErrorMessage } from "../../Utils/ErrorAxios.tsx";
import { useAlert } from "../../context/AlertContext.tsx";
import {
  deleteImageAPI,
  uploadImageAPI,
} from "../../../services/mediaService.ts";

const PromotionValidationAlert = () => {
  const { errors, submitCount } = useFormikContext<any>();
  const { showAlert } = useAlert();
  const lastSubmit = useRef(0);

  useEffect(() => {
    if (submitCount <= lastSubmit.current) return;
    lastSubmit.current = submitCount;

    const firstError = (value: any): string | null => {
      if (typeof value === "string") return value;
      if (value && typeof value === "object") {
        for (const item of Object.values(value)) {
          const message = firstError(item);
          if (message) return message;
        }
      }
      return null;
    };

    const message = firstError(errors);
    if (message) showAlert(message, "error");
  }, [errors, submitCount, showAlert]);

  return null;
};

const PromotionForm = ({
  mode,
  promotion,
  onSuccess,
  onSubmittingChange,
}: PromotionFormProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const products = useSelector((state: RootState) => state.products.products);
  const promotionListForDuplicateCheck = useSelector(
    (state: RootState) => state.promotion.promotions,
  );

  const activeProducts = useMemo(
    () => products.filter((product) => product.status),
    [products],
  );

  const categories = useMemo(
    () =>
      Array.from(
        new Set(
          activeProducts.map((product) => product.category).filter(Boolean),
        ),
      ),
    [activeProducts],
  );

  const [searchByGroup, setSearchByGroup] = useState<Record<number, string>>(
    {},
  );
  const [categoryByGroup, setCategoryByGroup] = useState<
    Record<number, string>
  >({});
  const [duplicateWarning, setDuplicateWarning] = useState<{
    name: string;
    status: string;
    reason: string;
    data: Parameters<typeof createPromotionAPI>[0];
  } | null>(null);
  const [savingDuplicate, setSavingDuplicate] = useState(false);
  const [pendingImageFile, setPendingImageFile] = useState<File | null>(null);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);
  const [selectedImageName, setSelectedImageName] = useState("");

  useEffect(() => {
    return () => {
      if (previewImageUrl) URL.revokeObjectURL(previewImageUrl);
    };
  }, [previewImageUrl]);

  const getGroupName = (productIds: string[]) => {
    const selected = activeProducts.filter((product) =>
      productIds.includes(product.id),
    );
    if (!selected.length) return "";
    const firstCategory = selected[0].category;

    return selected.every((product) => product.category === firstCategory) &&
      firstCategory
      ? firstCategory
      : selected[0].name;
  };

  const { showAlert } = useAlert();

  const toggleProduct = (
    productId: string,
    currentIds: string[],
    setFieldValue: (field: string, value: unknown) => void,
    fieldName: string,
    groupNameField: string,
  ) => {
    const nextIds = currentIds.includes(productId)
      ? currentIds.filter((id) => id !== productId)
      : [...currentIds, productId];

    setFieldValue(fieldName, nextIds);
    setFieldValue(groupNameField, getGroupName(nextIds));
  };

  const confirmDuplicatePromotion = async () => {
    if (!duplicateWarning || savingDuplicate) return;
    setSavingDuplicate(true);
    let newlyUploadedPublicId: string | null = null;
    try {
      let dataToCreate = { ...duplicateWarning.data };
      if (pendingImageFile) {
        const uploaded = await uploadImageAPI(
          pendingImageFile,
          "boutique-sabores/promociones",
        );
        newlyUploadedPublicId = uploaded.image_public_id;
        dataToCreate = {
          ...dataToCreate,
          image: uploaded.image,
          image_public_id: uploaded.image_public_id,
        };
      }
      const created = await createPromotionAPI(dataToCreate);
      dispatch(addPromotion(created));
      setPendingImageFile(null);
      setPreviewImageUrl(null);
      setSelectedImageName("");
      setDuplicateWarning(null);
      showAlert("Promoción creada correctamente", "success");
      await onSuccess();
    } catch (error) {
      if (newlyUploadedPublicId) {
        try {
          await deleteImageAPI(newlyUploadedPublicId);
        } catch (cleanupError) {
          console.error(
            "No se pudo limpiar la nueva imagen de la promoción:",
            cleanupError,
          );
        }
      }
      showAlert(getAxiosErrorMessage(error), "error");
    } finally {
      setSavingDuplicate(false);
    }
  };

  return (
    <Formik
      initialValues={getPromotionInitialValues(promotion)}
      enableReinitialize
      validationSchema={PromotionSchema}
      onSubmit={async (values, { setSubmitting }) => {
        onSubmittingChange?.(true);
        let newlyUploadedPublicId: string | null = null;
        const previousImagePublicId =
          promotion?.image_public_id ?? values.image_public_id ?? null;

        try {
          let promotionData = {
            name: values.name.trim(),
            image: values.image || null,
            image_public_id: values.image_public_id || null,
            description: values.items
              .map((item) => {
                const groupName =
                  getGroupName(item.product_ids) || item.name.trim();

                return `${Number(item.quantity)} ${groupName}`;
              })
              .join(" + "),
            price: Number(values.price),
            items: values.items.map((item, index) => ({
              name:
                getGroupName(item.product_ids) ||
                item.name.trim() ||
                `Grupo ${index + 1}`,
              quantity: Number(item.quantity),
              product_ids: item.product_ids,
            })),
            status: mode === "create" ? true : values.status,
          };

          if (mode === "create") {
            const normalizeName = (value: string) =>
              value
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .toLocaleLowerCase("es")
                .replace(/[^a-z0-9]+/g, " ")
                .trim();
            const compositionKey = (
              items: { quantity: number; product_ids: string[] }[],
            ) =>
              items
                .map(
                  (item) =>
                    `${Number(item.quantity)}:${[...item.product_ids].sort().join(",")}`,
                )
                .sort()
                .join("|");
            const newName = normalizeName(promotionData.name);
            const newComposition = compositionKey(promotionData.items);
            const matchedPromotion = promotionListForDuplicateCheck.find(
              (existing) => {
                const existingName = normalizeName(existing.name || "");
                const similarName =
                  existingName === newName ||
                  (newName.length >= 4 &&
                    existingName.length >= 4 &&
                    (existingName.includes(newName) ||
                      newName.includes(existingName)));
                const sameComposition =
                  compositionKey(
                    existing.items.map((item) => ({
                      quantity: item.quantity,
                      product_ids: item.product_ids,
                    })),
                  ) === newComposition;
                return similarName || sameComposition;
              },
            );
            if (matchedPromotion) {
              const statusLabel = matchedPromotion.status
                ? "ACTIVA"
                : "INACTIVA";
              const reason =
                compositionKey(
                  matchedPromotion.items.map((item) => ({
                    quantity: item.quantity,
                    product_ids: item.product_ids,
                  })),
                ) === newComposition
                  ? "La composición de productos coincide"
                  : "El nombre es igual o parecido";
              setDuplicateWarning({
                name: matchedPromotion.name,
                status: statusLabel,
                reason,
                data: promotionData,
              });
              return;
            }
            if (pendingImageFile) {
              const uploaded = await uploadImageAPI(
                pendingImageFile,
                "boutique-sabores/promociones",
              );
              newlyUploadedPublicId = uploaded.image_public_id;
              promotionData = {
                ...promotionData,
                image: uploaded.image,
                image_public_id: uploaded.image_public_id,
              };
            }
            const created = await createPromotionAPI(promotionData);
            dispatch(addPromotion(created));
          } else if (mode === "edit" && promotion) {
            if (pendingImageFile) {
              const uploaded = await uploadImageAPI(
                pendingImageFile,
                "boutique-sabores/promociones",
              );
              newlyUploadedPublicId = uploaded.image_public_id;
              promotionData = {
                ...promotionData,
                image: uploaded.image,
                image_public_id: uploaded.image_public_id,
              };
            }
            const updated = await updatePromotionAPI(
              promotion.id,
              promotionData,
            );

            dispatch(updatePromotion(updated));
          }

          if (
            newlyUploadedPublicId &&
            previousImagePublicId &&
            newlyUploadedPublicId !== previousImagePublicId
          ) {
            try {
              await deleteImageAPI(previousImagePublicId);
            } catch (cleanupError) {
              console.error(
                "No se pudo eliminar la imagen anterior de la promoción:",
                cleanupError,
              );
            }
          }
          setPendingImageFile(null);
          setPreviewImageUrl(null);
          setSelectedImageName("");

          showAlert(
            mode === "create"
              ? "Promoción creada correctamente"
              : "Promoción actualizada correctamente",
            "success",
          );

          await onSuccess();
        } catch (error) {
          if (newlyUploadedPublicId) {
            try {
              await deleteImageAPI(newlyUploadedPublicId);
            } catch (cleanupError) {
              console.error(
                "No se pudo limpiar la nueva imagen de la promoción:",
                cleanupError,
              );
            }
          }
          console.error("Error guardando promoción:", error);
          showAlert(getAxiosErrorMessage(error), "error");
        } finally {
          setSubmitting(false);
          onSubmittingChange?.(false);
        }
      }}
    >
      {({ values, setFieldValue }) => {
        const generatedDescription = values.items
          .map((item) => {
            const groupName =
              getGroupName(item.product_ids) || item.name.trim();
            return groupName ? `${Number(item.quantity)} ${groupName}` : "";
          })
          .filter(Boolean)
          .join(" + ");

        return (
          <>
            <Form id="promotion-form">
              <PromotionValidationAlert />
              <PromotionFormTemplate>
                <section className="promotion-edit-hero">
                  {previewImageUrl || values.image ? (
                    <img src={previewImageUrl || values.image || ""} alt="Vista previa de la promoción" />
                  ) : null}
                  <div className="hero-shade" />
                  <div className="hero-content">
                    <span className="hero-kind"><TagIcon weight="duotone" opacity={0.14} /> Promoción</span>
                    <Field name="name" type="text" placeholder="Nombre de la promoción" data-capitalize-words="true" aria-label="Nombre de la promoción" />
                    <p>{generatedDescription || "La descripción se completará según los grupos y productos seleccionados."}</p>
                    <div className="hero-controls">
                      {mode === "edit" && (
                        <button type="button" className={`status-pill ${values.status ? "active" : "inactive"}`} onClick={() => setFieldValue("status", !values.status)}>
                          <CheckIcon weight="duotone" opacity={0.14} /> {values.status ? "Activa" : "Inactiva"}
                        </button>
                      )}
                      <label className="upload-pill" htmlFor="promotion-image"><ImageIcon weight="duotone" opacity={0.14} /> {previewImageUrl || values.image ? "Cambiar imagen" : "Agregar imagen"}</label>
                      <input id="promotion-image" className="promotion-file-input" type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => {
                        const file = event.currentTarget.files?.[0];
                        if (!file) return;
                        if (file.size > 5 * 1024 * 1024) { showAlert("La imagen no puede superar los 5 MB.", "error"); event.currentTarget.value = ""; return; }
                        setPendingImageFile(file); setSelectedImageName(file.name); setPreviewImageUrl(URL.createObjectURL(file));
                      }} />
                    </div>
                    {selectedImageName && <small className="selected-file">Archivo seleccionado: {selectedImageName}</small>}
                  </div>
                </section>

                <section className="promotion-edit-metrics">
                  <label className="edit-metric price-metric"><span className="metric-icon"><TagIcon weight="duotone" opacity={0.14} /></span><span><small>Precio de venta</small><Field name="price" type="number" min="0" step="0.01" placeholder="0,00" onFocus={(event: FocusEvent<HTMLInputElement>) => event.target.select()} /></span></label>
                  <div className="edit-metric"><span className="metric-icon"><CubeIcon weight="duotone" opacity={0.14} /></span><span><small>Productos incluidos</small><strong>{values.items.reduce((total, item) => total + item.product_ids.length, 0)} productos</strong></span></div>
                  <div className="edit-metric"><span className="metric-icon"><StackIcon weight="duotone" opacity={0.14} /></span><span><small>Cantidad total</small><strong>{values.items.reduce((total, item) => total + (Number(item.quantity) || 0), 0)} unidades</strong></span></div>
                </section>

                <section className="promotion-edit-description">
                  <span className="description-icon"><TextAlignLeftIcon weight="duotone" opacity={0.14} /></span><strong>Descripción</strong><span className="description-copy">{generatedDescription || "Seleccioná productos para generar la descripción."}</span>
                </section>

                <section className="promotion-edit-products">
                  <div className="products-section-heading"><span><SquaresFourIcon weight="duotone" opacity={0.14} /></span><h3>Productos de la promoción</h3><small>Definí los grupos, cantidades y productos incluidos.</small></div>
                  <FieldArray name="items">
                    {({ push, remove }) => (
                      <div className="edit-groups-list">
                        {values.items.map((item, index) => {
                          const search = searchByGroup[index] ?? "";
                          const category = categoryByGroup[index] ?? "";
                          const filtered = activeProducts.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()) && (!category || product.category === category));
                          return (
                            <article className="edit-group-card" key={index}>
                              <header className="edit-group-header">
                                <div><small>GRUPO {index + 1}</small><strong>{getGroupName(item.product_ids) || "Seleccioná productos"}</strong></div>
                                <button type="button" className="select-all-button" onClick={() => { const nextIds = Array.from(new Set([...item.product_ids, ...filtered.map((product) => product.id)])); setFieldValue(`items.${index}.product_ids`, nextIds); setFieldValue(`items.${index}.name`, getGroupName(nextIds)); }} disabled={!filtered.length || filtered.every((product) => item.product_ids.includes(product.id))}><CheckIcon weight="duotone" opacity={0.14} /> Seleccionar todos</button>
                                {values.items.length > 1 && <button type="button" className="remove-group-button" onClick={() => remove(index)} aria-label={`Eliminar grupo ${index + 1}`}><TrashIcon weight="duotone" opacity={0.14} /></button>}
                              </header>
                              <div className="edit-group-toolbar">
                                <div className="quantity-control"><small>Cantidad incluida</small><div><button type="button" disabled={Number(item.quantity) <= 1} onClick={() => setFieldValue(`items.${index}.quantity`, Math.max(1, Number(item.quantity) - 1))}><MinusIcon weight="duotone" opacity={0.14} /></button><strong>{Number(item.quantity)}</strong><button type="button" onClick={() => setFieldValue(`items.${index}.quantity`, Number(item.quantity) + 1)}><PlusIcon weight="duotone" opacity={0.14} /></button></div></div>
                                <div className="selected-count"><strong>Productos</strong><span>{item.product_ids.length} seleccionados</span></div>
                                <input className="product-search" type="search" placeholder="Buscar producto..." value={search} onChange={(event) => setSearchByGroup((old) => ({ ...old, [index]: event.target.value }))} />
                                <select className="category-filter" value={category} onChange={(event) => setCategoryByGroup((old) => ({ ...old, [index]: event.target.value }))}><option value="">Todas las categorías</option>{categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}</select>
                              </div>
                              <div className="edit-product-selection">
                                {filtered.length ? filtered.map((product) => {
                                  const selected = item.product_ids.includes(product.id);
                                  return <button className={`edit-product-option ${selected ? "selected" : ""}`} key={product.id} type="button" onClick={() => toggleProduct(product.id, item.product_ids, setFieldValue, `items.${index}.product_ids`, `items.${index}.name`)}><span className="product-checkbox">{selected && <CheckIcon weight="bold" />}</span>{product.name}</button>;
                                }) : <p className="empty-products">{activeProducts.length ? "No hay coincidencias." : "No hay productos activos."}</p>}
                              </div>
                            </article>
                          );
                        })}
                        <button className="add-promotion-group" type="button" onClick={() => push({ name: "", quantity: 1, product_ids: [] })}><PlusIcon weight="duotone" opacity={0.14} /> Agregar grupo</button>
                      </div>
                    )}
                  </FieldArray>
                </section>
              </PromotionFormTemplate>
            </Form>
            <ModalForm
              isOpen={Boolean(duplicateWarning)}
              title="Promoción similar encontrada"
              description="Ya existe una promoción con un nombre o composición parecida."
              icon={<WarningIcon />}
              size="small"
              onClose={() => setDuplicateWarning(null)}
              footerActions={
                <button
                  type="button"
                  onClick={confirmDuplicatePromotion}
                  disabled={savingDuplicate}
                >
                  {savingDuplicate ? "Creando..." : "Crear de todas formas"}
                </button>
              }
            >
              {duplicateWarning && (
                <p>
                  Ya existe <strong>{duplicateWarning.name}</strong> (
                  {duplicateWarning.status}). {duplicateWarning.reason}. ¿Querés
                  crearla de todas formas?
                </p>
              )}
            </ModalForm>
          </>
        );
      }}
    </Formik>
  );
};

export default PromotionForm;
