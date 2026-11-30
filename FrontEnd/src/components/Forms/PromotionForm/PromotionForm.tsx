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
  MinusIcon
} from "@phosphor-icons/react";

import {
  FormContainer,
  PromotionEditorLayout,
  PromotionMainColumn,
  PromotionCompositionColumn,
  SectionTitle,
  FormGroup,
  PromotionImagePanel,
  PromotionImagePreview,
  PromotionImagePlaceholder,
  PromotionImageUpload,
  PromotionSelectedFile,
  ItemsContainer,
  PromotionItem,
  ItemHeader,
  RemoveItemButton,
  AddItemButton,
  ProductToolbar,
  SearchInput,
  CategorySelect,
  ProductSelection,
  ProductOption,
  ProductCheck,
  EmptyProductsMessage,
  PromotionDescriptionPreview,
  PromotionStatusRow,
  PromotionStatusSwitch,
  GroupQuantityControl,
  GroupProductsHeading,
  GroupControlsRow,
} from "./PromotionFormStyles.ts";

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
              <FormContainer>
                <PromotionEditorLayout>
                  <PromotionMainColumn>
                    <SectionTitle>Datos principales</SectionTitle>

                    <PromotionImagePanel>
                      {previewImageUrl || values.image ? (
                        <PromotionImagePreview
                          src={previewImageUrl || values.image || ""}
                          alt="Vista previa de la promoción"
                        />
                      ) : (
                        <PromotionImagePlaceholder>
                          <ImageIcon />
                          <strong>Imagen de la promoción</strong>
                          <span>Seleccioná una fotografía</span>
                        </PromotionImagePlaceholder>
                      )}

                      <PromotionImageUpload htmlFor="promotion-image">
                        {previewImageUrl || values.image
                          ? "Cambiar imagen"
                          : "Agregar imagen"}
                      </PromotionImageUpload>

                      <input
                        id="promotion-image"
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(event) => {
                          const file = event.currentTarget.files?.[0];
                          if (!file) return;

                          if (file.size > 5 * 1024 * 1024) {
                            showAlert(
                              "La imagen no puede superar los 5 MB.",
                              "error",
                            );
                            event.currentTarget.value = "";
                            return;
                          }

                                                                      
                                                                                     
                          setPendingImageFile(file);
                          setSelectedImageName(file.name);
                          setPreviewImageUrl(URL.createObjectURL(file));
                        }}
                      />

                      {selectedImageName && (
                        <PromotionSelectedFile title={selectedImageName}>
                          <span>Archivo seleccionado</span>
                          <strong>{selectedImageName}</strong>
                        </PromotionSelectedFile>
                      )}

                      <small>
                        JPG, PNG o WebP · Máximo 5 MB. La imagen se subirá al
                        guardar.
                      </small>
                    </PromotionImagePanel>

                    <FormGroup>
                      <label htmlFor="promotion-name">Nombre</label>
                      <Field
                        id="promotion-name"
                        name="name"
                        type="text"
                        placeholder="Ej. Promo Empanadas"
                        data-capitalize-words="true"
                      />
                    </FormGroup>

                    <FormGroup>
                      <label htmlFor="promotion-price">Precio</label>
                      <Field
                        id="promotion-price"
                        name="price"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0,00"
                        onFocus={(event: FocusEvent<HTMLInputElement>) =>
                          event.target.select()
                        }
                      />
                    </FormGroup>

                    <PromotionDescriptionPreview>
                      <label>Descripción generada</label>
                      <p>
                        {generatedDescription ||
                          "La descripción se completará automáticamente según los grupos y productos seleccionados."}
                      </p>
                    </PromotionDescriptionPreview>

                    {mode === "edit" && (
                      <PromotionStatusRow>
                        <div>
                          <strong>Promoción activa</strong>
                          <span>Disponible para utilizar en ventas.</span>
                        </div>
                        <PromotionStatusSwitch
                          type="button"
                          $active={Boolean(values.status)}
                          role="switch"
                          aria-checked={Boolean(values.status)}
                          onClick={() =>
                            setFieldValue("status", !values.status)
                          }
                        >
                          <span />
                        </PromotionStatusSwitch>
                      </PromotionStatusRow>
                    )}
                  </PromotionMainColumn>

                  <PromotionCompositionColumn>
                    <div className="composition-heading">
                      <SectionTitle>Productos incluidos</SectionTitle>
                      <span>
                        Definí los grupos y productos de la promoción.
                      </span>
                    </div>

                    <FieldArray name="items">
                      {({ push, remove }) => (
                        <ItemsContainer>
                          {values.items.map((item, index) => {
                            const search = searchByGroup[index] ?? "";
                            const category = categoryByGroup[index] ?? "";

                            const filtered = activeProducts.filter(
                              (product) =>
                                product.name
                                  .toLowerCase()
                                  .includes(search.toLowerCase()) &&
                                (!category || product.category === category),
                            );

                            return (
                              <PromotionItem key={index}>
                                <ItemHeader>
                                  <div>
                                    <span className="group-index">
                                      GRUPO {index + 1}
                                    </span>
                                    <strong>
                                      {getGroupName(item.product_ids) ||
                                        "Seleccioná productos"}
                                    </strong>
                                  </div>

                                  <AddItemButton
                                    type="button"
                                    onClick={() => {
                                      const nextIds = Array.from(
                                        new Set([
                                          ...item.product_ids,
                                          ...filtered.map(
                                            (product) => product.id,
                                          ),
                                        ]),
                                      );
                                      setFieldValue(
                                        `items.${index}.product_ids`,
                                        nextIds,
                                      );
                                      setFieldValue(
                                        `items.${index}.name`,
                                        getGroupName(nextIds),
                                      );
                                    }}
                                    disabled={
                                      !filtered.length ||
                                      filtered.every((product) =>
                                        item.product_ids.includes(product.id),
                                      )
                                    }
                                  >
                                    <CheckIcon /> Seleccionar todos
                                  </AddItemButton>

                                  {values.items.length > 1 && (
                                    <RemoveItemButton
                                      type="button"
                                      onClick={() => remove(index)}
                                      aria-label={`Eliminar grupo ${index + 1}`}
                                    >
                                      <TrashIcon />
                                    </RemoveItemButton>
                                  )}
                                </ItemHeader>

                                <Field
                                  type="hidden"
                                  name={`items.${index}.name`}
                                />

                                <GroupControlsRow>
                                  <GroupQuantityControl>
                                    <label>Cantidad incluida</label>
                                    <div className="stepper">
                                      <button
                                        type="button"
                                        aria-label="Disminuir cantidad"
                                        disabled={Number(item.quantity) <= 1}
                                        onClick={() =>
                                          setFieldValue(
                                            `items.${index}.quantity`,
                                            Math.max(
                                              1,
                                              Number(item.quantity) - 1,
                                            ),
                                          )
                                        }
                                      >
                                        <MinusIcon />
                                      </button>
                                      <strong>{Number(item.quantity)}</strong>
                                      <button
                                        type="button"
                                        aria-label="Aumentar cantidad"
                                        onClick={() =>
                                          setFieldValue(
                                            `items.${index}.quantity`,
                                            Number(item.quantity) + 1,
                                          )
                                        }
                                      >
                                        <PlusIcon />
                                      </button>
                                    </div>
                                  </GroupQuantityControl>

                                  <GroupProductsHeading>
                                    <strong>Productos</strong>
                                    <span>
                                      {item.product_ids.length} seleccionados
                                    </span>
                                  </GroupProductsHeading>

                                  <ProductToolbar>
                                    <SearchInput
                                      type="search"
                                      placeholder="Buscar producto..."
                                      value={search}
                                      onChange={(event) =>
                                        setSearchByGroup((old) => ({
                                          ...old,
                                          [index]: event.target.value,
                                        }))
                                      }
                                    />
                                    <CategorySelect
                                      value={category}
                                      onChange={(event) =>
                                        setCategoryByGroup((old) => ({
                                          ...old,
                                          [index]: event.target.value,
                                        }))
                                      }
                                    >
                                      <option value="">
                                        Todas las categorías
                                      </option>
                                      {categories.map((cat) => (
                                        <option key={cat} value={cat}>
                                          {cat}
                                        </option>
                                      ))}
                                    </CategorySelect>
                                  </ProductToolbar>
                                </GroupControlsRow>

                                <ProductSelection>
                                  {filtered.length ? (
                                    filtered.map((product) => {
                                      const selected =
                                        item.product_ids.includes(product.id);

                                      return (
                                        <ProductOption
                                          key={product.id}
                                          type="button"
                                          $selected={selected}
                                          onClick={() =>
                                            toggleProduct(
                                              product.id,
                                              item.product_ids,
                                              setFieldValue,
                                              `items.${index}.product_ids`,
                                              `items.${index}.name`,
                                            )
                                          }
                                        >
                                          <ProductCheck $selected={selected}>
                                            {selected && <CheckIcon />}
                                          </ProductCheck>
                                          <span>{product.name}</span>
                                        </ProductOption>
                                      );
                                    })
                                  ) : (
                                    <EmptyProductsMessage>
                                      {activeProducts.length
                                        ? "No hay coincidencias."
                                        : "No hay productos activos."}
                                    </EmptyProductsMessage>
                                  )}
                                </ProductSelection>
                              </PromotionItem>
                            );
                          })}

                          <AddItemButton
                            type="button"
                            onClick={() =>
                              push({ name: "", quantity: 1, product_ids: [] })
                            }
                          >
                            <PlusIcon /> Agregar grupo
                          </AddItemButton>
                        </ItemsContainer>
                      )}
                    </FieldArray>
                  </PromotionCompositionColumn>
                </PromotionEditorLayout>
              </FormContainer>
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
