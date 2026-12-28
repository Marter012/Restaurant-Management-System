import { useEffect, useMemo, useRef, useState } from "react";
import { Formik, Form, Field, useFormikContext } from "formik";
import { CheckIcon, PlusIcon } from "@phosphor-icons/react";

import {
  FormContainer,
  CategorySuggestions,
  CategorySuggestion,
  IngredientSuggestions,
  IngredientChip,
  IngredientSuggestionsTitle,
} from "./ProductFormStyles.ts";
import {
  ProductEditorContainer,
  ProductEditorHero,
  ProductEditorPhoto,
  ProductEditorFields,
  ProductEditorField,
  ProductEditorMetricValue,
  ProductEditorFactBody,
  ProductEditorGarnishToggle,
  ProductMetrics,
  ProductMetric,
  ProductFacts,
  ProductFact,
} from "../../Modals/ModalProduct/ModalProductStyles.ts";
import {
  TagIcon,
  PackageIcon,
  ChefHatIcon,
  ForkKnifeIcon,
  ImageIcon,
} from "@phosphor-icons/react";

import { useDispatch, useSelector } from "react-redux";

import type { ProductFormProps } from "../../../interfaces/Product.ts";

import type { AppDispatch, RootState } from "../../../store/store.ts";

import {
  addProduct,
  updateProduct,
} from "../../../store/slices/productSlice.ts";

import {
  createProductApi,
  updateProductApi,
} from "../../../services/productService.ts";

import {
  getProductInitialValues,
  ProductSchema,
} from "../../Schemas/ProductSchema.tsx";

import { useAlert } from "../../context/AlertContext.tsx";
import {
  deleteImageAPI,
  uploadImageAPI,
} from "../../../services/mediaService.ts";

const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es")
    .trim();

const formatCategory = (category: string) => {
  const trimmed = category.trim();

  if (!trimmed) return "";

  return (
    trimmed.charAt(0).toLocaleUpperCase("es") +
    trimmed.slice(1).toLocaleLowerCase("es")
  );
};

const getIngredients = (value: unknown): string[] => {
  if (Array.isArray(value)) {
    return value.map(String).flatMap((item) => item.split(","));
  }

  if (typeof value === "string") {
    return value.split(",");
  }

  return [];
};

const ProductFormValidationAlert = () => {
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

const ProductForm = ({
  mode,
  product,
  onSuccess,
  categories,
  onSubmittingChange,
}: ProductFormProps) => {
  const dispatch = useDispatch<AppDispatch>();

  const products = useSelector((state: RootState) => state.products.products);

  const { showAlert } = useAlert();

  const [showCategorySuggestions, setShowCategorySuggestions] = useState(false);
  const [pendingImageFile, setPendingImageFile] = useState<File | null>(null);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);
  const [selectedImageName, setSelectedImageName] = useState("");

  useEffect(() => {
    return () => {
      if (previewImageUrl) URL.revokeObjectURL(previewImageUrl);
    };
  }, [previewImageUrl]);

  const categoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target as Node)
      ) {
        setShowCategorySuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const capitalizeWords = (value: string) =>
    value.replace(/\p{L}+/gu, (word) => {
      if (word.length <= 2) return word;

      return word.charAt(0).toLocaleUpperCase("es") + word.slice(1);
    });

  return (
    <Formik
      initialValues={getProductInitialValues(product)}
      enableReinitialize
      validationSchema={ProductSchema}
      onSubmit={async (values, { setSubmitting }) => {
        onSubmittingChange?.(true);
        let newlyUploadedPublicId: string | null = null;
        const previousImagePublicId =
          product?.image_public_id ?? values.image_public_id ?? null;

        try {
          const formattedValues = {
            ...values,
            category: formatCategory(values.category),
            discount_percentage:
              values.discount_percentage == null ||
              String(values.discount_percentage).trim() === ""
                ? null
                : Number(values.discount_percentage),

            // Las opciones se administran en el catálogo global de Guarniciones.
            // El producto solo declara si permite seleccionar una al crear la comanda.
            garnish_options: [],

            ingredients: getIngredients(values.ingredients)
              .map((item) => item.trim())
              .filter(Boolean),
          };

          if (mode === "create") {
            const normalizedNewName = normalizeText(values.name || "");
            const similarProduct = products.find((existing) => {
              const existingName = normalizeText(existing.name || "");
              return (
                existingName === normalizedNewName ||
                (normalizedNewName.length >= 4 &&
                  existingName.length >= 4 &&
                  (existingName.includes(normalizedNewName) ||
                    normalizedNewName.includes(existingName)))
              );
            });
            if (similarProduct) {
              const statusLabel = similarProduct.status ? "activo" : "inactivo";
              const confirmed = window.confirm(
                `Ya existe un producto con un nombre igual o parecido: "${similarProduct.name}" (${statusLabel}). ¿Querés crear otro producto de todas formas?`,
              );
              if (!confirmed) return;
            }

            let dataToSave = { ...formattedValues };
            if (pendingImageFile) {
              const uploaded = await uploadImageAPI(
                pendingImageFile,
                "boutique-sabores/productos",
              );
              newlyUploadedPublicId = uploaded.image_public_id;
              dataToSave = {
                ...dataToSave,
                image: uploaded.image,
                image_public_id: uploaded.image_public_id,
              };
            }

            const productData = {
              ...dataToSave,
              quantity: 0,
            };

            const newProduct = await createProductApi(productData);

            dispatch(addProduct(newProduct));
          }

          if (mode === "edit" && product) {
            let dataToSave = { ...formattedValues };
            if (pendingImageFile) {
              const uploaded = await uploadImageAPI(
                pendingImageFile,
                "boutique-sabores/productos",
              );
              newlyUploadedPublicId = uploaded.image_public_id;
              dataToSave = {
                ...dataToSave,
                image: uploaded.image,
                image_public_id: uploaded.image_public_id,
              };
            }

            const updatedProduct = await updateProductApi(
              product.id,
              dataToSave,
            );

            dispatch(updateProduct(updatedProduct));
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
                "No se pudo eliminar la imagen anterior del producto:",
                cleanupError,
              );
            }
          }
          setPendingImageFile(null);
          setPreviewImageUrl(null);

          showAlert(
            mode === "create"
              ? "Producto creado correctamente"
              : "Producto actualizado correctamente",
            "success",
          );

          onSuccess();
        } catch (error) {
          if (newlyUploadedPublicId) {
            try {
              await deleteImageAPI(newlyUploadedPublicId);
            } catch (cleanupError) {
              console.error(
                "No se pudo limpiar la nueva imagen del producto:",
                cleanupError,
              );
            }
          }
          console.error("Error guardando producto:", error);

          showAlert("No se pudo guardar el producto", "error");
        } finally {
          setSubmitting(false);
          onSubmittingChange?.(false);
        }
      }}
    >
      {({ values, setFieldValue }) => {
        const categorySearch = normalizeText(values.category || "");

        const filteredCategories = (categories ?? []).filter((category) =>
          normalizeText(category).includes(categorySearch),
        );

        const selectedCategory = normalizeText(values.category || "");

        const suggestedIngredients = useMemo(() => {
          if (!selectedCategory) return [];

          const matchingProducts = products.filter(
            (item) => normalizeText(item.category || "") === selectedCategory,
          );

          const uniqueIngredients = new Map<string, string>();

          matchingProducts.forEach((item) => {
            getIngredients(item.ingredients).forEach((ingredient) => {
              const trimmed = ingredient.trim();

              if (!trimmed) return;

              const key = normalizeText(trimmed);

              if (!uniqueIngredients.has(key)) {
                uniqueIngredients.set(key, trimmed);
              }
            });
          });

          return Array.from(uniqueIngredients.values()).sort((a, b) =>
            a.localeCompare(b, "es"),
          );
        }, [products, selectedCategory]);

        const currentIngredients = getIngredients(values.ingredients)
          .map((item) => item.trim())
          .filter(Boolean);

        const toggleIngredient = (ingredient: string) => {
          const formattedIngredient = capitalizeWords(ingredient);

          const exists = currentIngredients.some(
            (item) =>
              normalizeText(item) === normalizeText(formattedIngredient),
          );

          const updatedIngredients = exists
            ? currentIngredients.filter(
                (item) =>
                  normalizeText(item) !== normalizeText(formattedIngredient),
              )
            : [...currentIngredients, formattedIngredient];

          setFieldValue("ingredients", updatedIngredients.join(", "));
        };

        return (
          <Form id="manage-product-form" className="activadoform">
            <ProductFormValidationAlert />
            <FormContainer>
              <ProductEditorContainer>
                <ProductEditorHero>
                  <ProductEditorPhoto>
                    {previewImageUrl || values.image ? (
                      <img
                        src={previewImageUrl || values.image}
                        alt="Vista previa del producto"
                      />
                    ) : (
                      <span>Sin fotografía</span>
                    )}
                    <label htmlFor="product-image">
                      <ImageIcon size={17} />{" "}
                      {selectedImageName || values.image
                        ? "Cambiar foto"
                        : "Agregar foto"}
                    </label>
                    <input
                      id="product-image"
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={(event) => {
                        const input = event.currentTarget;
                        const file = input.files?.[0];
                        if (!file) return;
                        if (
                          !["image/jpeg", "image/png", "image/webp"].includes(
                            file.type,
                          )
                        ) {
                          showAlert(
                            "Seleccioná una imagen JPG, PNG o WebP.",
                            "error",
                          );
                          input.value = "";
                          return;
                        }
                        if (file.size > 5 * 1024 * 1024) {
                          showAlert(
                            "La imagen no puede superar los 5 MB.",
                            "error",
                          );
                          input.value = "";
                          return;
                        }
                        setPendingImageFile(file);
                        setSelectedImageName(file.name);
                        setPreviewImageUrl(URL.createObjectURL(file));
                        input.value = "";
                      }}
                    />
                  </ProductEditorPhoto>
                  <ProductEditorFields>
                    <ProductEditorField className="wide">
                      Nombre del producto *
                      <Field
                        name="name"
                        type="text"
                        data-capitalize-words="true"
                        placeholder="Ej.: Empanada de jamón y queso"
                      />
                    </ProductEditorField>
                    <ProductEditorField className="wide">
                      Categoría *
                      <div ref={categoryRef} style={{ position: "relative" }}>
                        <Field
                          name="category"
                          type="text"
                          autoComplete="off"
                          data-capitalize-words="true"
                          placeholder="Escribí o seleccioná una categoría"
                          onFocus={() => setShowCategorySuggestions(true)}
                          onChange={(
                            event: React.ChangeEvent<HTMLInputElement>,
                          ) => {
                            setFieldValue("category", event.target.value);
                            setShowCategorySuggestions(true);
                          }}
                        />
                        {showCategorySuggestions &&
                          values.category.trim() &&
                          filteredCategories.length > 0 && (
                            <CategorySuggestions>
                              {filteredCategories.map((category) => (
                                <CategorySuggestion
                                  key={category}
                                  type="button"
                                  onClick={() => {
                                    setFieldValue(
                                      "category",
                                      formatCategory(category),
                                    );
                                    setShowCategorySuggestions(false);
                                  }}
                                >
                                  {formatCategory(category)}
                                </CategorySuggestion>
                              ))}
                            </CategorySuggestions>
                          )}
                      </div>
                    </ProductEditorField>
                    <ProductEditorField className="wide">
                      Fotografía
                      <small>
                        {selectedImageName ||
                          (values.image
                            ? "Se conservará la fotografía actual"
                            : "JPG, PNG o WebP · Máximo 5 MB. Se subirá al guardar.")}
                      </small>
                    </ProductEditorField>
                  </ProductEditorFields>
                </ProductEditorHero>

                <ProductMetrics>
                  <ProductMetric>
                    <div className="metric-icon" aria-hidden="true">
                      <TagIcon />
                    </div>
                    <ProductEditorMetricValue>
                      <label htmlFor="price">Precio de venta</label>
                      <Field
                        id="price"
                        name="price"
                        type="number"
                        min="0"
                        step="0.01"
                        onFocus={(event: React.FocusEvent<HTMLInputElement>) =>
                          event.target.select()
                        }
                      />
                    </ProductEditorMetricValue>
                  </ProductMetric>
                  <ProductMetric>
                    <div className="metric-icon" aria-hidden="true">
                      <PackageIcon />
                    </div>
                    <ProductEditorMetricValue>
                      <label>Stock disponible</label>
                      <strong>
                        {product?.quantity ?? 0}{" "}
                        {(product?.quantity ?? 0) === 1 ? "unidad" : "unidades"}
                      </strong>
                      <small>Se administra desde «Actualizar stock».</small>
                    </ProductEditorMetricValue>
                  </ProductMetric>
                  <ProductMetric>
                    <div className="metric-icon" aria-hidden="true">
                      <ForkKnifeIcon />
                    </div>
                    <ProductEditorMetricValue>
                      <label>Guarniciones</label>
                      <ProductEditorGarnishToggle htmlFor="has_garnish">
                        <Field
                          id="has_garnish"
                          type="checkbox"
                          name="has_garnish"
                        />
                          <small>Permitir selección en comanda</small>
                      </ProductEditorGarnishToggle>
                    </ProductEditorMetricValue>
                  </ProductMetric>
                </ProductMetrics>

                <ProductFacts>
                  <ProductFact>
                    <div className="fact-mark" aria-hidden="true">
                      <ChefHatIcon />
                    </div>
                    <ProductEditorFactBody>
                      <label htmlFor="ingredients">Ingredientes</label>
                      <Field
                        id="ingredients"
                        name="ingredients"
                        type="text"
                        data-capitalize-words="true"
                        placeholder="Ej.: pollo, cebolla, morrón, condimentos"
                      />
                      <small>
                        Separá los ingredientes con comas. Se podrán quitar
                        individualmente por porción.
                      </small>
                      {values.category.trim() && (
                        <IngredientSuggestions>
                          <IngredientSuggestionsTitle>
                            <span>Ingredientes de esta categoría</span>
                            <small>
                              {suggestedIngredients.length} disponibles
                            </small>
                          </IngredientSuggestionsTitle>
                          {suggestedIngredients.length > 0 ? (
                            <div className="ingredient-chips">
                              {suggestedIngredients.map((ingredient) => {
                                const selected = currentIngredients.some(
                                  (item) =>
                                    normalizeText(item) ===
                                    normalizeText(ingredient),
                                );
                                return (
                                  <IngredientChip
                                    key={normalizeText(ingredient)}
                                    type="button"
                                    $selected={selected}
                                    onClick={() => toggleIngredient(ingredient)}
                                  >
                                    {selected ? <CheckIcon /> : <PlusIcon />}
                                    {formatCategory(ingredient)}
                                  </IngredientChip>
                                );
                              })}
                            </div>
                          ) : (
                            <p className="no-ingredients">
                              Todavía no hay ingredientes registrados en esta
                              categoría. Podés agregarlos escribiendo en el
                              campo.
                            </p>
                          )}
                        </IngredientSuggestions>
                      )}
                    </ProductEditorFactBody>
                  </ProductFact>
                </ProductFacts>
              </ProductEditorContainer>
            </FormContainer>
          </Form>
        );
      }}
    </Formik>
  );
};

export default ProductForm;
