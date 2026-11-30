import { useEffect, useMemo, useRef, useState } from "react";
import { Formik, Form, Field, useFormikContext } from "formik";
import {
  CheckIcon,
  PlusIcon
} from "@phosphor-icons/react";

import {
  FormContainer,
  FormGroup,
  CategorySuggestions,
  CategorySuggestion,
  IngredientSuggestions,
  IngredientChip,
  IngredientSuggestionsTitle,
} from "./ProductFormStyles.ts";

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
import { deleteImageAPI, uploadImageAPI } from "../../../services/mediaService.ts";

const normalizeText = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es")
    .trim();

const formatCategory = (category: string) => {
  const trimmed = category.trim();

  if (!trimmed) return "";

  return trimmed.charAt(0).toLocaleUpperCase("es") +
    trimmed.slice(1).toLocaleLowerCase("es");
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

  const products = useSelector(
    (state: RootState) => state.products.products,
  );

  const { showAlert } = useAlert();

  const [showCategorySuggestions, setShowCategorySuggestions] =
    useState(false);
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

    return (
      word.charAt(0).toLocaleUpperCase("es") +
      word.slice(1)
    );
  });

  return (
    <Formik
      initialValues={getProductInitialValues(product)}
      enableReinitialize
      validationSchema={ProductSchema}
      onSubmit={async (values, { setSubmitting }) => {
        onSubmittingChange?.(true);
        let newlyUploadedPublicId: string | null = null;
        const previousImagePublicId = product?.image_public_id ?? values.image_public_id ?? null;

        try {
          const formattedValues = {
            ...values,
            category: formatCategory(values.category),
            discount_percentage:
              values.discount_percentage == null ||
              String(values.discount_percentage).trim() === ""
                ? null
                : Number(values.discount_percentage),

            garnish_options: values.has_garnish
              ? String(values.garnish_options ?? "")
                  .split(",")
                  .map((item) => item.trim())
                  .filter(Boolean)
              : [],

            ingredients: getIngredients(values.ingredients)
              .map((item) => item.trim())
              .filter(Boolean),
          };

          if (mode === "create") {
            const normalizedNewName = normalizeText(values.name || "");
            const similarProduct = products.find((existing) => {
              const existingName = normalizeText(existing.name || "");
              return existingName === normalizedNewName ||
                (normalizedNewName.length >= 4 && existingName.length >= 4 &&
                  (existingName.includes(normalizedNewName) || normalizedNewName.includes(existingName)));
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

          if (newlyUploadedPublicId && previousImagePublicId && newlyUploadedPublicId !== previousImagePublicId) {
            try {
              await deleteImageAPI(previousImagePublicId);
            } catch (cleanupError) {
              console.error("No se pudo eliminar la imagen anterior del producto:", cleanupError);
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
              console.error("No se pudo limpiar la nueva imagen del producto:", cleanupError);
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
            (item) =>
              normalizeText(item.category || "") === selectedCategory,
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
              <div className="fieldsForm">
                <div className="product-main-grid">
                  <FormGroup className="product-image-group">
                    <label htmlFor="product-image">Fotografía</label>

                    <div className="product-image-content">
                      <div className="product-image-preview">
                        {(previewImageUrl || values.image) ? (
                          <img
                            src={previewImageUrl || values.image}
                            alt="Vista previa del producto"
                          />
                        ) : (
                          <span>Sin foto</span>
                        )}
                      </div>

                      <div className="product-image-controls">
                        <label className="product-file-button" htmlFor="product-image">
                          {selectedImageName ? "Cambiar fotografía" : "Seleccionar fotografía"}
                        </label>

                        <input
                          id="product-image"
                          className="product-file-input"
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={(event) => {
                            const input = event.currentTarget;
                            const file = input.files?.[0];
                            if (!file) return;

                            const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
                            if (!allowedTypes.includes(file.type)) {
                              showAlert("Seleccioná una imagen JPG, PNG o WebP.", "error");
                              input.value = "";
                              return;
                            }

                            if (file.size > 5 * 1024 * 1024) {
                              showAlert("La imagen no puede superar los 5 MB.", "error");
                              input.value = "";
                              return;
                            }

                            setPendingImageFile(file);
                            setSelectedImageName(file.name);
                            setPreviewImageUrl(URL.createObjectURL(file));
                            input.value = "";
                          }}
                        />

                        <span className="product-file-name" title={selectedImageName || undefined}>
                          {selectedImageName ||
                            (values.image ? "Se conservará la fotografía actual" : "Ninguna fotografía seleccionada")}
                        </span>

                        <small>JPG, PNG o WebP · Máximo 5 MB. La imagen se subirá al guardar.</small>
                      </div>
                    </div>
                  </FormGroup>

                  <div className="product-fields-grid">
                    <div className="twoItems">
                      <FormGroup>
                        <label htmlFor="name">Nombre</label>
                        <Field
                          id="name"
                          name="name"
                          type="text"
                          data-capitalize-words="true"
                          placeholder="Ej.: Empanada de jamón y queso"
                        />
                      </FormGroup>

                      <FormGroup className="price-group">
                        <label htmlFor="price">Precio</label>
                        <Field
                          id="price"
                          name="price"
                          type="number"
                          min="0"
                          step="0.01"
                          onFocus={(event: React.FocusEvent<HTMLInputElement>) => event.target.select()}
                        />
                      </FormGroup>
                    </div>

                    <div className="twoItems category-discount-row">
                      <FormGroup className="category-group">
                        <label htmlFor="category">Categoría</label>
                        <div className="category-input" ref={categoryRef}>
                          <Field
                            id="category"
                            name="category"
                            type="text"
                            autoComplete="off"
                            data-capitalize-words="true"
                            placeholder="Escribí o seleccioná una categoría"
                            onFocus={() => setShowCategorySuggestions(true)}
                            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                              setFieldValue("category", event.target.value);
                              setShowCategorySuggestions(true);
                            }}
                          />

                          {showCategorySuggestions && values.category.trim() && filteredCategories.length > 0 && (
                            <CategorySuggestions>
                              {filteredCategories.map((category) => (
                                <CategorySuggestion
                                  key={category}
                                  type="button"
                                  onClick={() => {
                                    setFieldValue("category", formatCategory(category));
                                    setShowCategorySuggestions(false);
                                  }}
                                >
                                  {formatCategory(category)}
                                </CategorySuggestion>
                              ))}
                            </CategorySuggestions>
                          )}
                        </div>
                      </FormGroup>

                      <FormGroup className="discount-field">
                        <label htmlFor="discount_percentage">Descuento individual (%)</label>
                        <Field
                          id="discount_percentage"
                          name="discount_percentage"
                          type="number"
                          min="0"
                          max="100"
                          step="0.1"
                          placeholder="Sin descuento"
                        />
                        <small>Si queda vacío, se utiliza el descuento general del establecimiento.</small>
                      </FormGroup>
                    </div>
                  </div>
                </div>

                <div className="product-details-grid">
                  <FormGroup className="ingredients-group">
                    <label htmlFor="ingredients">Ingredientes del producto</label>
                    <Field
                      id="ingredients"
                      name="ingredients"
                      type="text"
                      data-capitalize-words="true"
                      placeholder="Ej.: pollo, cebolla, morrón, condimentos"
                    />
                    <small>Separá los ingredientes con comas. En Nueva comanda se podrán quitar individualmente por porción.</small>

                    {values.category.trim() && (
                      <IngredientSuggestions>
                        <IngredientSuggestionsTitle>
                          <span>Ingredientes de esta categoría</span>
                          <small>{suggestedIngredients.length} disponibles</small>
                        </IngredientSuggestionsTitle>

                        {suggestedIngredients.length > 0 ? (
                          <div className="ingredient-chips">
                            {suggestedIngredients.map((ingredient) => {
                              const selected = currentIngredients.some(
                                (item) => normalizeText(item) === normalizeText(ingredient),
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
                          <p className="no-ingredients">Todavía no hay ingredientes registrados en esta categoría. Podés agregarlos escribiendo en el campo.</p>
                        )}
                      </IngredientSuggestions>
                    )}
                  </FormGroup>

                  <FormGroup className="garnish-group">
                    <label className="garnish-toggle" htmlFor="has_garnish">
                      <Field
                        id="has_garnish"
                        type="checkbox"
                        name="has_garnish"
                        className="garnish-checkbox"
                      />
                      <span className="garnish-toggle-copy">
                        <strong>Incluye guarnición sin costo</strong>
                        <small>El cliente podrá elegir una opción al pedir este producto.</small>
                      </span>
                    </label>

                    {values.has_garnish && (
                      <div className="garnish-options">
                        <label htmlFor="garnish_options">Opciones disponibles</label>
                        <Field
                          id="garnish_options"
                          name="garnish_options"
                          type="text"
                          data-capitalize-words="true"
                          placeholder="Ej.: Papas fritas, ensalada"
                        />
                        <small>Separá cada opción con una coma.</small>
                      </div>
                    )}
                  </FormGroup>
                </div>
              </div>
            </FormContainer>
          </Form>
        );
      }}
    </Formik>
  );
};

export default ProductForm;