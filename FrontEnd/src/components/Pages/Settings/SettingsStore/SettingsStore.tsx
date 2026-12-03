import ProcessingOverlay from "../../../ProcessingOverlay/ProcessingOverlay.tsx";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  CheckIcon,
  EyeIcon,
  ImageIcon,
  PaletteIcon,
  PhoneIcon,
  StorefrontIcon,
  TagIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  XIcon,
  ChecksIcon,
} from "@phosphor-icons/react";
import {
  StoreSettingsWrap,
  StoreSettingsGrid,
  StoreSettingsField,
  StoreSettingsActions,
  StoreSettingsNotice,
  StoreSettingsSection,
  StoreSettingsSectionHeader,
  StoreSettingsSectionIcon,
  StoreSettingsToggle,
  StoreSettingsOptions,
  StoreSettingsStatus,
} from "./SettingsStoreStyles.ts";
import type { Product } from "../../../../interfaces/Product.ts";
import {
  deleteImageAPI,
  uploadImageAPI,
} from "../../../../services/mediaService.ts";
import { useSelector } from "react-redux";
import type { RootState } from "../../../../store/store.ts";
import { getStoreSettingsAPI, updateStoreSettingsAPI } from "../../../../services/storeSettingsService.ts";
import StoreCustomers from "./StoreCustomers.tsx";

type Theme = {
  primary: string;
  accent: string;
  canvas: string;
  surface: string;
  surface_strong: string;
  ink: string;
  muted: string;
  border: string;
};

type StoreConfig = {
  store_title: string;
  tagline: string;
  hero_title: string;
  hero_description: string;
  hero_image: string | null;
  logo_url: string | null;
  hero_image_public_id: string | null;
  logo_public_id: string | null;
  featured_product_ids: string[];
  enabled_product_ids: string[];
  catalog_restricted: boolean;
  enabled_promotion_ids: string[];
  promotion_selection_restricted: boolean;
  product_discounts: Record<string, number>;
  general_store_discount: number;
  theme: Theme;
  show_promotions: boolean;
  show_featured: boolean;
  delivery_enabled: boolean;
  pickup_enabled: boolean;
  allow_out_of_stock: boolean;
};

const defaults: StoreConfig = {
  store_title: "",
  tagline: "Hecho para disfrutar",
  hero_title: "Tu próximo favorito está acá.",
  hero_description: "Elegí lo que más te gusta y armá tu pedido.",
  hero_image: null,
  logo_url: null,
  hero_image_public_id: null,
  logo_public_id: null,
  featured_product_ids: [],
  enabled_product_ids: [],
  catalog_restricted: false,
  enabled_promotion_ids: [],
  promotion_selection_restricted: false,
  product_discounts: {},
  general_store_discount: 0,
  theme: {
    primary: "var(--color-primary)",
    accent: "var(--color-accent)",
    canvas: "var(--color-background)",
    surface: "var(--color-background)",
    surface_strong: "var(--color-white)",
    ink: "var(--color-text)",
    muted: "var(--color-text-secondary)",
    border: "var(--color-border)",
  },
  show_promotions: true,
  show_featured: true,
  delivery_enabled: false,
  pickup_enabled: true,
  allow_out_of_stock: false,
};

const colorLabels: Record<keyof Theme, string> = {
  primary: "Color principal",
  accent: "Color de acento",
  canvas: "Fondo general",
  surface: "Superficies",
  surface_strong: "Superficie destacada",
  ink: "Texto principal",
  muted: "Texto secundario",
  border: "Bordes",
};

const normalizeConfig = (value: Partial<StoreConfig>): StoreConfig => ({
  ...defaults,
  ...value,
  theme: { ...defaults.theme, ...(value.theme ?? {}) },
  featured_product_ids: value.featured_product_ids ?? [],
  enabled_product_ids: value.enabled_product_ids ?? [],
  enabled_promotion_ids: value.enabled_promotion_ids ?? [],
  product_discounts: value.product_discounts ?? {},
});

function StoreConfiguration() {
  const previewFrame = useRef<HTMLIFrameElement>(null);
  const env = (import.meta as ImportMeta & { env: Record<string, string> }).env;
  const previewUrl = env.VITE_STORE_PREVIEW_URL || "about:blank";

  const [config, setConfig] = useState<StoreConfig>(defaults);
  const [savedConfig, setSavedConfig] = useState<StoreConfig>(defaults);
  const [savedPhone, setSavedPhone] = useState("");
  const [savedPublicSalesEnabled, setSavedPublicSalesEnabled] = useState(false);
  const [phone, setPhone] = useState("");
  const [publicSalesEnabled, setPublicSalesEnabled] = useState(false);
  const [busy, setBusy] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [productSearch, setProductSearch] = useState("");
  const [productCategory, setProductCategory] = useState("all");
  const [productStock, setProductStock] = useState("all");
  const [featuredSearch, setFeaturedSearch] = useState("");
  const [promotionSearch, setPromotionSearch] = useState("");
  const [discountSearch, setDiscountSearch] = useState("");
  const [discountFilter, setDiscountFilter] = useState("all");
  const [pendingHeroFile, setPendingHeroFile] = useState<File | null>(null);
  const [pendingLogoFile, setPendingLogoFile] = useState<File | null>(null);
  const [heroPreviewUrl, setHeroPreviewUrl] = useState<string | null>(null);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);

  const products = useSelector(
    (state: RootState) => state.products.products,
  ).filter((product) => product.status);

  const promotions = useSelector(
    (state: RootState) => state.promotion.promotions,
  ).filter((promotion) => promotion.status);

  useEffect(() => {
    return () => {
      if (heroPreviewUrl) URL.revokeObjectURL(heroPreviewUrl);
    };
  }, [heroPreviewUrl]);
  useEffect(() => {
    return () => {
      if (logoPreviewUrl) URL.revokeObjectURL(logoPreviewUrl);
    };
  }, [logoPreviewUrl]);

  useEffect(() => {
    let active = true;

    const loadStore = async () => {
      try {
        setBusy(true);
        setError("");

        const data = await getStoreSettingsAPI();

        if (!active) return;

        const initialConfig = normalizeConfig(data);
        const initialPhone = String(data.phone_number ?? "");
        const initialPublicSales = Boolean(data.public_sales_enabled);

        setConfig(initialConfig);
        setSavedConfig(initialConfig);

        setPhone(initialPhone);
        setSavedPhone(initialPhone);

        setPublicSalesEnabled(initialPublicSales);
        setSavedPublicSalesEnabled(initialPublicSales);
      } catch (error) {
        if (active) {
          setError(
            "No se pudo cargar la configuración del Store. Verificá la conexión y los permisos.",
          );
        }
      } finally {
        if (active) setBusy(false);
      }
    };

    void loadStore();

    return () => {
      active = false;
    };
  }, []);

  const selectStoreImage = (file: File | undefined, field: "hero" | "logo") => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Seleccioná un archivo de imagen válido.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("La imagen no puede superar los 5 MB.");
      return;
    }

    setError("");
    setMessage(
      "La imagen está seleccionada. Se subirá al guardar los cambios.",
    );
    const preview = URL.createObjectURL(file);

    if (field === "hero") {
      if (heroPreviewUrl) URL.revokeObjectURL(heroPreviewUrl);
      setPendingHeroFile(file);
      setHeroPreviewUrl(preview);
    } else {
      if (logoPreviewUrl) URL.revokeObjectURL(logoPreviewUrl);
      setPendingLogoFile(file);
      setLogoPreviewUrl(preview);
    }
  };

  const update = <K extends keyof StoreConfig>(
    key: K,
    value: StoreConfig[K],
  ) => {
    setConfig((current) => ({ ...current, [key]: value }));
  };

  useEffect(() => {
    previewFrame.current?.contentWindow?.postMessage(
      { type: "STORE_PREVIEW_CONFIG", configuration: config },
      "*",
    );
  }, [config]);

  const toggleId = (ids: string[], id: string, checked: boolean) =>
    checked ? [...ids, id] : ids.filter((item) => item !== id);

  const categories = useMemo(
    () =>
      [
        ...new Set(products.map((product) => product.category).filter(Boolean)),
      ].sort((a, b) => a.localeCompare(b, "es")),
    [products],
  );

  const filteredProducts = useMemo(() => {
    const term = productSearch.trim().toLocaleLowerCase("es");
    return products.filter(
      (product) =>
        (!term || product.name.toLocaleLowerCase("es").includes(term)) &&
        (productCategory === "all" || product.category === productCategory) &&
        (productStock === "all" ||
          (productStock === "available"
            ? product.quantity > 0
            : product.quantity <= 0)),
    );
  }, [products, productSearch, productCategory, productStock]);

  const filteredFeaturedProducts = useMemo(() => {
    const term = featuredSearch.trim().toLocaleLowerCase("es");
    return products.filter(
      (product) => !term || product.name.toLocaleLowerCase("es").includes(term),
    );
  }, [products, featuredSearch]);

  const filteredPromotions = useMemo(() => {
    const term = promotionSearch.trim().toLocaleLowerCase("es");
    return promotions.filter(
      (promotion) =>
        !term || promotion.name.toLocaleLowerCase("es").includes(term),
    );
  }, [promotions, promotionSearch]);

  const filteredDiscountProducts = useMemo(() => {
    const term = discountSearch.trim().toLocaleLowerCase("es");
    return products.filter((product) => {
      const hasCustomDiscount =
        config.product_discounts[product.id] !== undefined;
      return (
        (!term || product.name.toLocaleLowerCase("es").includes(term)) &&
        (discountFilter === "all" ||
          (discountFilter === "custom"
            ? hasCustomDiscount
            : !hasCustomDiscount))
      );
    });
  }, [products, discountSearch, discountFilter, config.product_discounts]);

  const updateVisibleProductSelection = (
    key: "enabled_product_ids" | "featured_product_ids",
    visible: Product[],
    selected: boolean,
  ) => {
    const visibleIds = new Set(visible.map((product) => product.id));
    update(
      key,
      selected
        ? [
            ...new Set([
              ...config[key],
              ...visible.map((product) => product.id),
            ]),
          ]
        : config[key].filter((id) => !visibleIds.has(id)),
    );
  };

  const hasConfigChanges = (keys: (keyof StoreConfig)[]) =>
    keys.some(
      (key) => JSON.stringify(config[key]) !== JSON.stringify(savedConfig[key]),
    ) ||
    (keys.includes("hero_image") && Boolean(pendingHeroFile)) ||
    (keys.includes("logo_url") && Boolean(pendingLogoFile));

  const saveSection = async (
    sectionName: string,
    keys: (keyof StoreConfig)[],
    options?: { phone?: boolean; publicSales?: boolean },
  ) => {
    setError("");
    setMessage("");

    if (options?.phone) {
      const digits = phone.trim().replace(/\D/g, "");
      if (phone.trim() && (digits.length < 8 || digits.length > 15)) {
        setError(
          "Ingresá un teléfono válido con código de país y área (entre 8 y 15 dígitos).",
        );
        return;
      }
    }

    if (
      keys.includes("general_store_discount") &&
      (config.general_store_discount < 0 || config.general_store_discount > 100)
    ) {
      setError("El descuento general del Store debe estar entre 0 y 100 %.");
      return;
    }

    setSaving(true);
    const newlyUploadedPublicIds: string[] = [];
    let oldHeroPublicIdToDelete: string | null = null;
    let oldLogoPublicIdToDelete: string | null = null;
    try {
      const sectionValues = Object.fromEntries(
        keys.map((key) => [key, config[key]]),
      ) as Partial<StoreConfig>;
      const payloadConfig = { ...savedConfig, ...sectionValues };

      if (keys.includes("hero_image") && pendingHeroFile) {
        const uploaded = await uploadImageAPI(
          pendingHeroFile,
          "boutique-sabores/store/portada",
        );
        newlyUploadedPublicIds.push(uploaded.image_public_id);
        oldHeroPublicIdToDelete = savedConfig.hero_image_public_id;
        payloadConfig.hero_image = uploaded.image;
        payloadConfig.hero_image_public_id = uploaded.image_public_id;
      }

      if (keys.includes("logo_url") && pendingLogoFile) {
        const uploaded = await uploadImageAPI(
          pendingLogoFile,
          "boutique-sabores/store/logo",
        );
        newlyUploadedPublicIds.push(uploaded.image_public_id);
        oldLogoPublicIdToDelete = savedConfig.logo_public_id;
        payloadConfig.logo_url = uploaded.image;
        payloadConfig.logo_public_id = uploaded.image_public_id;
      }

      const data = await updateStoreSettingsAPI({
        ...payloadConfig,
        phone_number: options?.phone ? phone.trim() : savedPhone,
        public_sales_enabled: options?.publicSales
          ? publicSalesEnabled
          : savedPublicSalesEnabled,
      });

      const persistedConfig = normalizeConfig(data);
      const persistedSection = Object.fromEntries(
        keys.map((key) => [key, persistedConfig[key]]),
      ) as Partial<StoreConfig>;

      setSavedConfig((current) => ({ ...current, ...persistedSection }));
      setConfig((current) => ({ ...current, ...persistedSection }));

      for (const oldPublicId of [
        oldHeroPublicIdToDelete,
        oldLogoPublicIdToDelete,
      ]) {
        if (oldPublicId && !newlyUploadedPublicIds.includes(oldPublicId)) {
          try {
            await deleteImageAPI(oldPublicId);
          } catch (cleanupError) {
            console.error(
              "No se pudo eliminar una imagen anterior del Store:",
              cleanupError,
            );
          }
        }
      }
      if (pendingHeroFile && keys.includes("hero_image")) {
        setPendingHeroFile(null);
        setHeroPreviewUrl(null);
      }
      if (pendingLogoFile && keys.includes("logo_url")) {
        setPendingLogoFile(null);
        setLogoPreviewUrl(null);
      }

      if (options?.phone) {
        const persistedPhone = String(data.phone_number ?? "");
        setPhone(persistedPhone);
        setSavedPhone(persistedPhone);
      }
      if (options?.publicSales) {
        const persistedSales = Boolean(data.public_sales_enabled);
        setPublicSalesEnabled(persistedSales);
        setSavedPublicSalesEnabled(persistedSales);
      }

      setMessage(`${sectionName}: cambios guardados correctamente.`);
    } catch (saveError) {
      for (const publicId of newlyUploadedPublicIds) {
        try {
          await deleteImageAPI(publicId);
        } catch (cleanupError) {
          console.error(
            "No se pudo limpiar una nueva imagen del Store:",
            cleanupError,
          );
        }
      }
      console.error("Error guardando configuración del Store:", saveError);
      setError(
        `No se pudieron guardar los cambios de ${sectionName.toLowerCase()}. Verificá los permisos y volvé a intentarlo.`,
      );
    } finally {
      setSaving(false);
    }
  };

  if (busy)
    return (
      <ProcessingOverlay
        title="Preparando tu Store"
        message="Estamos cargando la configuración, el contenido y las ventas."
      />
    );

  return (
    <StoreSettingsWrap>
      <header className="store-page-header">
        <span>CANAL DE VENTAS DIGITAL</span>
        <h2>Configuración del Store</h2>
        <p>
          Todo lo que modifica el contenido, la presentación y el comportamiento
          de la tienda pública se administra desde esta sección.
        </p>
      </header>

      <StoreSettingsNotice>
        Los cambios de esta pantalla afectan exclusivamente al FrontEnd-Store.
        La configuración operativa del sistema de gestión se administra en
        Configuración → General.
      </StoreSettingsNotice>

      <StoreSettingsSection>
        <StoreSettingsSectionHeader>
          <StoreSettingsSectionIcon>
            <StorefrontIcon />
          </StoreSettingsSectionIcon>
          <div>
            <h3>Identidad y contenido principal</h3>
            <p>
              Nombre público, mensajes y contenido de portada que verá el
              cliente.
            </p>
          </div>
        </StoreSettingsSectionHeader>
        <StoreSettingsGrid>
          <StoreSettingsField>
            <span>Nombre / título de la tienda</span>
            <input
              value={config.store_title}
              maxLength={120}
              onChange={(event) => update("store_title", event.target.value)}
              placeholder="Ej.: Boutique de Sabores"
            />
          </StoreSettingsField>
          <StoreSettingsField>
            <span>Frase superior</span>
            <input
              value={config.tagline}
              maxLength={180}
              onChange={(event) => update("tagline", event.target.value)}
            />
          </StoreSettingsField>
          <StoreSettingsField $wide>
            <span>Título principal de portada</span>
            <input
              value={config.hero_title}
              maxLength={180}
              onChange={(event) => update("hero_title", event.target.value)}
            />
          </StoreSettingsField>
          <StoreSettingsField $wide>
            <span>Descripción de portada</span>
            <textarea
              value={config.hero_description}
              maxLength={500}
              onChange={(event) =>
                update("hero_description", event.target.value)
              }
            />
          </StoreSettingsField>
          <StoreSettingsField>
            <span>Fotografía de portada</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) =>
                selectStoreImage(event.currentTarget.files?.[0], "hero")
              }
            />
            {(heroPreviewUrl || config.hero_image) && (
              <img
                src={heroPreviewUrl || config.hero_image || ""}
                alt="Vista previa de portada"
                style={{
                  width: "100%",
                  maxWidth: 320,
                  height: 110,
                  objectFit: "cover",
                  borderRadius: 10,
                }}
              />
            )}
            <small>JPG, PNG o WebP · Máximo 5 MB. Se subirá al guardar.</small>
          </StoreSettingsField>
          <StoreSettingsField>
            <span>Logo de la tienda</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) =>
                selectStoreImage(event.currentTarget.files?.[0], "logo")
              }
            />
            {(logoPreviewUrl || config.logo_url) && (
              <img
                src={logoPreviewUrl || config.logo_url || ""}
                alt="Vista previa del logo"
                style={{
                  width: 110,
                  height: 90,
                  objectFit: "contain",
                  borderRadius: 10,
                }}
              />
            )}
            <small>JPG, PNG o WebP · Máximo 5 MB. Se subirá al guardar.</small>
          </StoreSettingsField>
        </StoreSettingsGrid>
        <StoreSettingsActions>
          <button
            type="button"
            onClick={() =>
              void saveSection("Identidad y contenido", [
                "store_title",
                "tagline",
                "hero_title",
                "hero_description",
                "hero_image",
                "logo_url",
                "hero_image_public_id",
                "logo_public_id",
              ])
            }
            disabled={
              saving ||
              !hasConfigChanges([
                "store_title",
                "tagline",
                "hero_title",
                "hero_description",
                "hero_image",
                "logo_url",
                "hero_image_public_id",
                "logo_public_id",
              ])
            }
          >
            <CheckIcon />{" "}
            {saving ? "Guardando..." : "Guardar identidad y contenido"}
          </button>
        </StoreSettingsActions>
      </StoreSettingsSection>

      <StoreSettingsSection>
        <StoreSettingsSectionHeader>
          <StoreSettingsSectionIcon>
            <StorefrontIcon />
          </StoreSettingsSectionIcon>
          <div>
            <h3>Disponibilidad de ventas online</h3>
            <p>
              Controlá si los clientes pueden iniciar y completar pedidos desde
              la tienda pública.
            </p>
          </div>
        </StoreSettingsSectionHeader>
        <StoreSettingsToggle>
          <input
            type="checkbox"
            checked={publicSalesEnabled}
            onChange={(event) => setPublicSalesEnabled(event.target.checked)}
          />
          <span>Habilitar ventas y checkout del FrontEnd-Store</span>
        </StoreSettingsToggle>
        <StoreSettingsToggle>
          <input
            type="checkbox"
            checked={config.allow_out_of_stock}
            onChange={(event) =>
              update("allow_out_of_stock", event.target.checked)
            }
          />
          <span>Habilitar ventas sin stock en el FrontEnd-Store</span>
        </StoreSettingsToggle>
        <StoreSettingsActions>
          <button
            type="button"
            onClick={() =>
              void saveSection(
                "Disponibilidad de ventas",
                ["allow_out_of_stock"],
                { publicSales: true },
              )
            }
            disabled={
              saving ||
              (publicSalesEnabled === savedPublicSalesEnabled &&
                config.allow_out_of_stock === savedConfig.allow_out_of_stock)
            }
          >
            <CheckIcon /> {saving ? "Guardando..." : "Guardar disponibilidad"}
          </button>
        </StoreSettingsActions>
      </StoreSettingsSection>

      <StoreSettingsSection>
        <StoreSettingsSectionHeader>
          <StoreSettingsSectionIcon>
            <PhoneIcon />
          </StoreSettingsSectionIcon>
          <div>
            <h3>Contacto y WhatsApp</h3>
            <p>
              Datos públicos utilizados para la comunicación y confirmación de
              pedidos.
            </p>
          </div>
        </StoreSettingsSectionHeader>
        <StoreSettingsGrid>
          <StoreSettingsField>
            <span>Nombre comercial de referencia</span>
            <input
              value={config.store_title || "Nombre del establecimiento"}
              readOnly
            />
          </StoreSettingsField>
          <StoreSettingsField>
            <span>WhatsApp de pedidos</span>
            <input
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="5493511234567"
            />
            <small>Ingresalo con código de país y área.</small>
          </StoreSettingsField>
        </StoreSettingsGrid>
        <StoreSettingsActions>
          <button
            type="button"
            onClick={() =>
              void saveSection("Contacto y WhatsApp", [], { phone: true })
            }
            disabled={saving || phone.trim() === savedPhone}
          >
            <CheckIcon /> {saving ? "Guardando..." : "Guardar contacto"}
          </button>
        </StoreSettingsActions>
      </StoreSettingsSection>

      <StoreSettingsSection>
        <StoreSettingsSectionHeader>
          <StoreSettingsSectionIcon>
            <PaletteIcon />
          </StoreSettingsSectionIcon>
          <div>
            <h3>Identidad visual</h3>
            <p>
              Personalizá la paleta cromática de la tienda. Los cambios se
              reflejan en los componentes que consumen el tema del Store.
            </p>
          </div>
        </StoreSettingsSectionHeader>
        <StoreSettingsGrid>
          {(Object.keys(colorLabels) as (keyof Theme)[]).map((key) => (
            <StoreSettingsField key={key}>
              <span>{colorLabels[key]}</span>
              <div className="store-color-control">
                <input
                  type="color"
                  value={config.theme[key]}
                  onChange={(event) =>
                    update("theme", {
                      ...config.theme,
                      [key]: event.target.value,
                    })
                  }
                />
                <code>{config.theme[key]}</code>
              </div>
            </StoreSettingsField>
          ))}
        </StoreSettingsGrid>
        <StoreSettingsActions>
          <button
            type="button"
            onClick={() => void saveSection("Identidad visual", ["theme"])}
            disabled={saving || !hasConfigChanges(["theme"])}
          >
            <CheckIcon /> {saving ? "Guardando..." : "Guardar identidad visual"}
          </button>
        </StoreSettingsActions>
      </StoreSettingsSection>

      <StoreSettingsSection>
        <StoreSettingsSectionHeader>
          <StoreSettingsSectionIcon>
            <ImageIcon />
          </StoreSettingsSectionIcon>
          <div>
            <h3>Productos publicados y destacados</h3>
            <p>
              Elegí qué productos aparecen en el catálogo y cuáles se muestran
              como destacados.
            </p>
          </div>
        </StoreSettingsSectionHeader>
        <StoreSettingsToggle>
          <input
            type="checkbox"
            checked={config.catalog_restricted}
            onChange={(event) =>
              update("catalog_restricted", event.target.checked)
            }
          />
          <span>Restringir el catálogo a los productos seleccionados</span>
        </StoreSettingsToggle>
        <div className="store-selection-summary">
          <strong>{config.enabled_product_ids.length}</strong> productos
          seleccionados <span>·</span> {filteredProducts.length} resultados
          visibles de {products.length}
        </div>
        <div className="store-filter-toolbar">
          <label className="store-search">
            <MagnifyingGlassIcon />
            <input
              type="search"
              value={productSearch}
              onChange={(event) => setProductSearch(event.target.value)}
              placeholder="Buscar producto por nombre..."
              aria-label="Buscar productos para publicar"
            />
            {productSearch && (
              <button
                type="button"
                onClick={() => setProductSearch("")}
                aria-label="Limpiar búsqueda"
              >
                <XIcon />
              </button>
            )}
          </label>
          <label className="store-filter-select">
            <FunnelIcon />
            <select
              value={productCategory}
              onChange={(event) => setProductCategory(event.target.value)}
            >
              <option value="all">Todas las categorías</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>
          <label className="store-filter-select">
            <select
              value={productStock}
              onChange={(event) => setProductStock(event.target.value)}
            >
              <option value="all">Todo el stock</option>
              <option value="available">Con stock</option>
              <option value="empty">Sin stock</option>
            </select>
          </label>
        </div>
        <div className="store-bulk-actions">
          <button
            type="button"
            onClick={() =>
              updateVisibleProductSelection(
                "enabled_product_ids",
                filteredProducts,
                true,
              )
            }
          >
            <ChecksIcon /> Seleccionar resultados
          </button>
          <button
            type="button"
            onClick={() =>
              updateVisibleProductSelection(
                "enabled_product_ids",
                filteredProducts,
                false,
              )
            }
          >
            Quitar selección visible
          </button>
        </div>
        <StoreSettingsOptions>
          {filteredProducts.map((product) => (
            <label key={product.id}>
              <input
                type="checkbox"
                checked={config.enabled_product_ids.includes(product.id)}
                onChange={(event) =>
                  update(
                    "enabled_product_ids",
                    toggleId(
                      config.enabled_product_ids,
                      product.id,
                      event.target.checked,
                    ),
                  )
                }
              />
              <span>{product.name}</span>
              <small
                className={product.quantity > 0 ? "has-stock" : "no-stock"}
              >
                Stock: {product.quantity}
              </small>
            </label>
          ))}
          {!filteredProducts.length && (
            <p>No hay productos que coincidan con los filtros.</p>
          )}
        </StoreSettingsOptions>
        <StoreSettingsToggle>
          <input
            type="checkbox"
            checked={config.show_featured}
            onChange={(event) => update("show_featured", event.target.checked)}
          />
          <span>Mostrar sección de productos destacados</span>
        </StoreSettingsToggle>
        {config.show_featured && (
          <>
            <div className="store-selection-summary">
              <strong>{config.featured_product_ids.length}</strong> productos
              destacados
            </div>
            <label className="store-search">
              <MagnifyingGlassIcon />
              <input
                type="search"
                value={featuredSearch}
                onChange={(event) => setFeaturedSearch(event.target.value)}
                placeholder="Buscar producto para destacar..."
                aria-label="Buscar productos destacados"
              />
              {featuredSearch && (
                <button
                  type="button"
                  onClick={() => setFeaturedSearch("")}
                  aria-label="Limpiar búsqueda"
                >
                  <XIcon />
                </button>
              )}
            </label>
            <div className="store-bulk-actions">
              <button
                type="button"
                onClick={() =>
                  updateVisibleProductSelection(
                    "featured_product_ids",
                    filteredFeaturedProducts,
                    true,
                  )
                }
              >
                <ChecksIcon /> Destacar resultados
              </button>
              <button
                type="button"
                onClick={() =>
                  updateVisibleProductSelection(
                    "featured_product_ids",
                    filteredFeaturedProducts,
                    false,
                  )
                }
              >
                Quitar destacados visibles
              </button>
            </div>
            <StoreSettingsOptions>
              {filteredFeaturedProducts.map((product) => (
                <label key={`featured-${product.id}`}>
                  <input
                    type="checkbox"
                    checked={config.featured_product_ids.includes(product.id)}
                    onChange={(event) =>
                      update(
                        "featured_product_ids",
                        toggleId(
                          config.featured_product_ids,
                          product.id,
                          event.target.checked,
                        ),
                      )
                    }
                  />
                  <span>{product.name}</span>
                  <small>Destacado</small>
                </label>
              ))}
              {!filteredFeaturedProducts.length && (
                <p>No hay productos que coincidan con la búsqueda.</p>
              )}
            </StoreSettingsOptions>
          </>
        )}
        <StoreSettingsActions>
          <button
            type="button"
            onClick={() =>
              void saveSection("Productos publicados y destacados", [
                "enabled_product_ids",
                "catalog_restricted",
                "featured_product_ids",
                "show_featured",
              ])
            }
            disabled={
              saving ||
              !hasConfigChanges([
                "enabled_product_ids",
                "catalog_restricted",
                "featured_product_ids",
                "show_featured",
              ])
            }
          >
            <CheckIcon /> {saving ? "Guardando..." : "Guardar productos"}
          </button>
        </StoreSettingsActions>
      </StoreSettingsSection>

      <StoreSettingsSection>
        <StoreSettingsSectionHeader>
          <StoreSettingsSectionIcon>
            <TagIcon />
          </StoreSettingsSectionIcon>
          <div>
            <h3>Promociones y descuentos del Store</h3>
            <p>
              Controlá qué promociones se publican y los descuentos exclusivos
              del canal online.
            </p>
          </div>
        </StoreSettingsSectionHeader>
        <StoreSettingsToggle>
          <input
            type="checkbox"
            checked={config.show_promotions}
            onChange={(event) =>
              update("show_promotions", event.target.checked)
            }
          />
          <span>Mostrar sección de promociones</span>
        </StoreSettingsToggle>
        <StoreSettingsToggle>
          <input
            type="checkbox"
            checked={config.promotion_selection_restricted}
            onChange={(event) =>
              update("promotion_selection_restricted", event.target.checked)
            }
          />
          <span>Restringir a promociones seleccionadas</span>
        </StoreSettingsToggle>
        <div className="store-selection-summary">
          <strong>{config.enabled_promotion_ids.length}</strong> promociones
          seleccionadas · {filteredPromotions.length} resultados visibles
        </div>
        <label className="store-search">
          <MagnifyingGlassIcon />
          <input
            type="search"
            value={promotionSearch}
            onChange={(event) => setPromotionSearch(event.target.value)}
            placeholder="Buscar promoción por nombre..."
            aria-label="Buscar promociones"
          />
          {promotionSearch && (
            <button
              type="button"
              onClick={() => setPromotionSearch("")}
              aria-label="Limpiar búsqueda"
            >
              <XIcon />
            </button>
          )}
        </label>
        <StoreSettingsOptions>
          {filteredPromotions.map((promotion) => (
            <label key={promotion.id}>
              <input
                type="checkbox"
                checked={config.enabled_promotion_ids.includes(promotion.id)}
                onChange={(event) =>
                  update(
                    "enabled_promotion_ids",
                    toggleId(
                      config.enabled_promotion_ids,
                      promotion.id,
                      event.target.checked,
                    ),
                  )
                }
              />
              <span>{promotion.name}</span>
            </label>
          ))}
          {!filteredPromotions.length && (
            <p>No hay promociones que coincidan con la búsqueda.</p>
          )}
        </StoreSettingsOptions>
        <div className="store-discount-panel">
          <div className="store-discount-heading">
            <div>
              <strong>Descuento general del Store</strong>
              <p>
                Se aplica a los productos que no tengan un descuento individual.
              </p>
            </div>
            <span className="discount-badge">
              {config.general_store_discount}%
            </span>
          </div>
          <StoreSettingsField className="store-discount-field">
            <span>Porcentaje general</span>
            <div className="store-discount-input">
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={config.general_store_discount}
                onChange={(event) =>
                  update(
                    "general_store_discount",
                    Math.min(100, Math.max(0, Number(event.target.value) || 0)),
                  )
                }
              />
              <span>%</span>
            </div>
          </StoreSettingsField>
          <div className="store-discount-heading individual">
            <div>
              <strong>Descuentos individuales por producto</strong>
              <p>
                Un descuento individual reemplaza al porcentaje general para ese
                producto.
              </p>
            </div>
            <span className="discount-count">
              {Object.keys(config.product_discounts).length} personalizados
            </span>
          </div>
          <div className="store-discount-tools">
            <label className="store-search">
              <MagnifyingGlassIcon />
              <input
                type="search"
                value={discountSearch}
                onChange={(event) => setDiscountSearch(event.target.value)}
                placeholder="Buscar producto..."
                aria-label="Buscar producto para configurar descuento"
              />
              {discountSearch && (
                <button
                  type="button"
                  onClick={() => setDiscountSearch("")}
                  aria-label="Limpiar búsqueda"
                >
                  <XIcon />
                </button>
              )}
            </label>
            <label className="store-filter-select">
              <FunnelIcon />
              <select
                value={discountFilter}
                onChange={(event) => setDiscountFilter(event.target.value)}
              >
                <option value="all">Todos los productos</option>
                <option value="custom">Con descuento propio</option>
                <option value="general">Usan descuento general</option>
              </select>
            </label>
          </div>
          <div className="store-product-discounts">
            {filteredDiscountProducts.map((product) => {
              const customDiscount = config.product_discounts[product.id];
              return (
                <label key={`discount-${product.id}`}>
                  <span className="discount-product-name">
                    {product.name}
                    <small>
                      {customDiscount === undefined
                        ? `Usa el general (${config.general_store_discount}%)`
                        : "Descuento personalizado"}
                    </small>
                  </span>
                  <div className="discount-product-control">
                    <input
                      aria-label={`Descuento Store para ${product.name}`}
                      type="number"
                      min="0"
                      max="100"
                      step="0.5"
                      placeholder={`General: ${config.general_store_discount}%`}
                      value={customDiscount ?? ""}
                      onChange={(event) => {
                        const next = { ...config.product_discounts };
                        if (event.target.value === "") delete next[product.id];
                        else
                          next[product.id] = Math.min(
                            100,
                            Math.max(0, Number(event.target.value) || 0),
                          );
                        update("product_discounts", next);
                      }}
                    />
                    <span>%</span>
                    {customDiscount !== undefined && (
                      <button
                        type="button"
                        title="Restablecer descuento general"
                        onClick={() => {
                          const next = { ...config.product_discounts };
                          delete next[product.id];
                          update("product_discounts", next);
                        }}
                      >
                        Usar general
                      </button>
                    )}
                  </div>
                </label>
              );
            })}
            {!filteredDiscountProducts.length && (
              <p className="discount-empty">
                No hay productos que coincidan con el filtro.
              </p>
            )}
          </div>
        </div>
        <StoreSettingsActions>
          <button
            type="button"
            onClick={() =>
              void saveSection("Promociones y descuentos", [
                "show_promotions",
                "promotion_selection_restricted",
                "enabled_promotion_ids",
                "general_store_discount",
                "product_discounts",
              ])
            }
            disabled={
              saving ||
              !hasConfigChanges([
                "show_promotions",
                "promotion_selection_restricted",
                "enabled_promotion_ids",
                "general_store_discount",
                "product_discounts",
              ])
            }
          >
            <CheckIcon />{" "}
            {saving ? "Guardando..." : "Guardar promociones y descuentos"}
          </button>
        </StoreSettingsActions>
      </StoreSettingsSection>

      <StoreSettingsSection>
        <StoreSettingsSectionHeader>
          <StoreSettingsSectionIcon>
            <EyeIcon />
          </StoreSettingsSectionIcon>
          <div>
            <h3>Secciones y modalidades de compra</h3>
            <p>
              Definí qué alternativas estarán disponibles para los clientes.
            </p>
          </div>
        </StoreSettingsSectionHeader>
        <StoreSettingsToggle>
          <input
            type="checkbox"
            checked={config.delivery_enabled}
            onChange={(event) =>
              update("delivery_enabled", event.target.checked)
            }
          />
          <span>Habilitar entrega a domicilio</span>
        </StoreSettingsToggle>
        <StoreSettingsToggle>
          <input
            type="checkbox"
            checked={config.pickup_enabled}
            onChange={(event) => update("pickup_enabled", event.target.checked)}
          />
          <span>Habilitar retiro en el local</span>
        </StoreSettingsToggle>
        <StoreSettingsActions>
          <button
            type="button"
            onClick={() =>
              void saveSection("Modalidades de compra", [
                "delivery_enabled",
                "pickup_enabled",
              ])
            }
            disabled={
              saving ||
              !hasConfigChanges(["delivery_enabled", "pickup_enabled"])
            }
          >
            <CheckIcon /> {saving ? "Guardando..." : "Guardar modalidades"}
          </button>
        </StoreSettingsActions>
      </StoreSettingsSection>

      <StoreSettingsSection>
        <StoreSettingsSectionHeader>
          <StoreSettingsSectionIcon>
            <EyeIcon />
          </StoreSettingsSectionIcon>
          <div>
            <h3>Previsualización de la tienda</h3>
            <p>
              Vista del sitio público. Configurá VITE_STORE_PREVIEW_URL en el
              FrontEnd de gestión para habilitarla.
            </p>
          </div>
        </StoreSettingsSectionHeader>
        {previewUrl !== "about:blank" ? (
          <iframe
            ref={previewFrame}
            title="Previsualización del FrontEnd-Store"
            src={previewUrl}
            loading="lazy"
            onLoad={() =>
              previewFrame.current?.contentWindow?.postMessage(
                { type: "STORE_PREVIEW_CONFIG", configuration: config },
                "*",
              )
            }
          />
        ) : (
          <p className="store-preview-empty">
            La previsualización no está configurada. Las opciones se pueden
            guardar igualmente.
          </p>
        )}
      </StoreSettingsSection>

      {error && (
        <StoreSettingsStatus $error role="alert">
          {error}
        </StoreSettingsStatus>
      )}
      {message && (
        <StoreSettingsStatus role="status">{message}</StoreSettingsStatus>
      )}
    </StoreSettingsWrap>
  );
}

export default function SettingsStore() {
  const [activeTab, setActiveTab] = useState<"configuration" | "customers">("configuration");
  const [openedCustomers, setOpenedCustomers] = useState(false);
  const tabStyle = (active: boolean): CSSProperties => ({
    minHeight: 48, minWidth: 150, padding: "11px 20px", border: "1px solid var(--color-border)",
    borderRadius: 10, background: active ? "var(--color-primary)" : "var(--color-surface)",
    color: active ? "var(--color-white)" : "var(--color-primary)", font: "inherit",
    fontSize: ".82rem", fontWeight: 800, cursor: "pointer",
  });
  return (
    <div style={{ display: "grid", gap: 18, width:"100%" }}>
      <nav aria-label="Secciones del Store" style={{ display: "grid", gridTemplateColumns:"repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
        <button type="button" aria-pressed={activeTab === "configuration"} style={tabStyle(activeTab === "configuration")} onClick={() => setActiveTab("configuration")}>Configuración</button>
        <button type="button" aria-pressed={activeTab === "customers"} style={tabStyle(activeTab === "customers")} onClick={() => { setOpenedCustomers(true); setActiveTab("customers"); }}>Clientes</button>
      </nav>
      <div style={{ display: activeTab === "configuration" ? "block" : "none" }}><StoreConfiguration /></div>
      {openedCustomers && <div style={{ display: activeTab === "customers" ? "block" : "none" }}><StoreCustomers /></div>}
    </div>
  );
}
