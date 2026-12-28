# Graph Report - BoutiqueSabores-v2.0  (2026-12-20)

## Corpus Check
- 460 files · ~188,495 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 9 file(s) not represented in the graph (top: .example 4, (none) 3, .webmanifest 2)

## Summary
- 3898 nodes · 10258 edges · 161 communities (137 shown, 24 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 247 edges (avg confidence: 0.92)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c6c09f72`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ManageUser.tsx
- HistoryCash.tsx
- store_service.py
- broadcast_change
- Product/ProductModal.tsx
- promotions.py
- OrderForm.tsx
- SettingsGeneral.tsx
- CashDayStyles.ts
- ProductModal/ProductModal.tsx
- PrintStatusModal.tsx
- AppStyles.ts
- HeroSection/HeroSection.tsx
- datetime
- NotFoundException
- CustomerAccount/CustomerAccount.tsx
- ref_react
- CashStatus.tsx
- ModalOrderOptions.tsx
- ManageOrder.tsx
- store/store.ts
- ModalProductStyles.ts
- Account/CustomerAccount.tsx
- SettingsService
- CashDayModals.tsx
- websocketService.ts
- ClosedStoreScreen/ClosedStoreScreen.tsx
- authService.ts
- app/main.py
- CustomerAccount.styles.ts
- ManagePromotions.tsx
- dependencies/auth.py
- CashDay.tsx
- notifications.py
- PromotionForm.tsx
- money
- print_agents.py
- publicApi.ts
- types/store.ts
- ProductForm.tsx
- CashRegister.tsx
- SettingsStore.tsx
- FrontEnd/package.json
- ModalOrderCreate.tsx
- FrontEnd-Store/package.json
- Product.ts
- Orders.tsx
- StoreCustomers.tsx
- Layout/StoreOverlays.tsx
- ConnectionManager
- Routes.tsx
- SettingsArca.tsx
- StorePageContent.tsx
- StoreOverlays/StoreOverlays.tsx
- arca_security_service.py
- StockForm.tsx
- ProcessingOverlay
- ProductModal.styles.ts
- ref_styled_components
- FrontEnd-Store/src/utils/icons.ts
- store.py
- printAgentService.ts
- Invoicing.tsx
- routes/auth.py
- Notifications.tsx
- Page.tsx
- ProductsForOrder.tsx
- HeroSection.styles.ts
- store_schema.py
- ManageProducts.tsx
- PageHeaders.tsx
- ProductGrid/ProductGrid.tsx
- CloseCashForm.tsx
- BulkProductEditor.tsx
- getAxiosErrorMessage
- compilerOptions
- InitialAdminCredentials.tsx
- ProductCard.styles.ts
- OpenCashForm.tsx
- ModalForm
- OnlineOrders.tsx
- compilerOptions
- OrderConfigurationModals.tsx
- Promotion
- compilerOptions
- PromotionService
- dependencies
- AlertContext.tsx
- TimePicker
- Home.tsx
- Catalog/PromotionBuilderModal.tsx
- StoreCustomerService
- 🖥️ Frontend — Boutique de Sabores
- ButtonStyles.ts
- UserForm.tsx
- Promotion.ts
- NotificationsOptIn.tsx
- AuthContext.tsx
- ModalPrintFalse.tsx
- Login.tsx
- StoreCustomerRepository
- Catalog.styles.ts
- StoreHeader.styles.ts
- FrontEnd/src/components/CardLoading/CardLoading.tsx
- SettingsStoreContact.tsx
- MAG Print Agent universal — despliegue
- MAG Print Agent universal — despliegue
- ref_phosphor_icons_react
- renderReadableData
- MAG Print Agent universal — despliegue
- Boutique de Sabores — FrontEnd Store
- OTPProvider
- buildOrderTicket
- FrontEnd/src/main.tsx
- FrontEnd Store — navegación por secciones, cuenta e historial
- OTPService
- BoutiqueSabores Backend — cambios aplicados
- CardLoading.styles.ts
- CartDrawer.styles.ts
- PromotionBuilderModal.styles.ts
- StoreRepository
- store_customer_admin_service.py
- Seguridad, cuentas y notificaciones PWA
- Store sin OTP (OTP preparado, desactivado)
- Seguridad, cuentas y notificaciones PWA
- scripts-upload-category-defaults.mjs
- loadResetStatus
- Seguridad, cuentas y notificaciones PWA
- FrontEnd Store — estructura y sincronización
- Settings
- password_reset_schema.py
- CLAUDE.md
- Portal.tsx
- printAgentBase.ts
- Cambios FrontEnd Store – noviembre 2026
- Integración del Front Store con Gestión y Backend
- FrontEnd Store — estructura refactorizada
- Catalog/CategoryFilter.tsx
- StoreFooter.styles.ts
- Rankings y destacados del Store
- scripts
- LoadingScreen.styles.ts
- TelegramProvider
- TwilioProvider
- BoutiqueSabores Backend
- FrontEnd-Store/src/vite-env.d.ts
- PrintAgentDevices
- Props
- Props
- FrontEnd-Store/vercel.json
- FrontEnd/tsconfig.json
- FrontEnd/vercel.json
- viewMode.ts
- PaymentMethod.ts

## God Nodes (most connected - your core abstractions)
1. `HistoryCash()` - 102 edges
2. `ManageUser()` - 102 edges
3. `PrintStatus()` - 83 edges
4. `OrderForm()` - 66 edges
5. `CustomerAccount()` - 57 edges
6. `NotFoundException` - 49 edges
7. `CustomerAccount()` - 46 edges
8. `PromotionForm()` - 46 edges
9. `ModalForm()` - 45 edges
10. `getAxiosErrorMessage()` - 45 edges

## Surprising Connections (you probably didn't know these)
- `Estructura principal` --references--> `App()`  [INFERRED]
  FrontEnd-Store/README-REFACTOR.md → FrontEnd-Store/src/App.tsx
- `1. Organización agregada` --references--> `StoreCustomerCreate`  [INFERRED]
  BackEnd/docs/CAMBIOS_ARQUITECTURA_Y_CUENTA_STORE.md → BackEnd/app/schema/store_schema.py
- `Cancelación y reembolso` --references--> `OrderService`  [INFERRED]
  BackEnd/docs/STORE_ARQUITECTURA_CUENTAS_Y_REEMBOLSOS.md → BackEnd/app/services/order_service.py
- `Cancelación y reembolso` --references--> `require_admin()`  [INFERRED]
  BackEnd/docs/STORE_ARQUITECTURA_CUENTAS_Y_REEMBOLSOS.md → BackEnd/app/api/dependencies/auth.py
- `Responsabilidades` --references--> `SalesAnalyticsRepository`  [INFERRED]
  BackEnd/docs/STORE_RANKINGS_Y_ANALITICA.md → BackEnd/app/repositories/sales_analytics_repository.py

## Import Cycles
- None detected.

## Communities (161 total, 24 thin omitted)

### Community 0 - "ManageUser.tsx"
Cohesion: 0.05
Nodes (103): ManageUser(), clearSelectedUserStorage(), handleCancelEdit(), handleChangePassword(), handleCreateUser(), handleSave(), handleSelectUser(), handleUserCreated() (+95 more)

### Community 1 - "HistoryCash.tsx"
Cohesion: 0.05
Nodes (93): currency(), HistoryCash(), handlePrint(), openEdit(), renderDifference(), localDateTimeValue(), CalculationResult, CalculationRow (+85 more)

### Community 2 - "store_service.py"
Cohesion: 0.06
Nodes (30): BaseRepository, CashMovementRepository, CashRegisterRepository, OrderRepository, ProductRepository, PromotionRepository, StockMovementRepository, BaseService (+22 more)

### Community 3 - "broadcast_change"
Cohesion: 0.05
Nodes (39): get_recent_activity(), create_cash_movement(), delete_cash_movement(), update_cash_movement(), create_cash_register(), create_order(), update_order(), bulk_update_products() (+31 more)

### Community 4 - "Product/ProductModal.tsx"
Cohesion: 0.06
Nodes (76): ProductCard(), Props, AddButton, Card, DiscountBadge, ImageWrap, NoPhotoBadge, OldPrice (+68 more)

### Community 5 - "promotions.py"
Cohesion: 0.06
Nodes (33): get_current_user(), get_cash_movement(), get_cash_movements(), get_cash_register(), get_cash_registers(), update_cash_register(), get_order(), get_orders() (+25 more)

### Community 6 - "OrderForm.tsx"
Cohesion: 0.07
Nodes (68): formatOrderMoney(), OrderForm(), AddExtraButton, CombinedPaymentRow, CombinedPayments, CombinedPaymentsHeading, CustomerInput, DataSection (+60 more)

### Community 7 - "SettingsGeneral.tsx"
Cohesion: 0.06
Nodes (59): Brand(), BrandContainer, initializeApp(), DEFAULT_COMMERCIAL, DEFAULT_OPERATIONAL, SettingsGeneral(), confirmRetention(), requestRetentionPreview() (+51 more)

### Community 8 - "CashDayStyles.ts"
Cohesion: 0.06
Nodes (56): CashContent, CashDashboard, CashDashboardActions, CashDashboardCloseButton, CashDashboardGrid, CashDashboardHeader, CashDashboardPanel, CashDashboardTable (+48 more)

### Community 9 - "ProductModal/ProductModal.tsx"
Cohesion: 0.08
Nodes (53): Catalog(), collectSearchValues(), normalizeSearch(), Props, SortMode, CatalogHeader(), Props, AvailabilityToggle (+45 more)

### Community 10 - "PrintStatusModal.tsx"
Cohesion: 0.09
Nodes (60): PrintStatus(), WorkTab, ActionGrid, ApiDataCard, ApiDataTitle, ApiJobCancelButton, BasicSettingsGrid, CheckControl (+52 more)

### Community 11 - "AppStyles.ts"
Cohesion: 0.10
Nodes (45): CartDrawer(), Props, CartDrawerPanel, CartFooter, CartImagePlaceholder, CartItemRow, CartItems, InlineNotice (+37 more)

### Community 12 - "HeroSection/HeroSection.tsx"
Cohesion: 0.09
Nodes (51): getWhatsAppUrl(), HeroSection(), HeroSectionProps, actionBase, CardFootnote, Hero, HeroActions, HeroBackdrop (+43 more)

### Community 13 - "datetime"
Cohesion: 0.09
Nodes (14): PasswordResetRepository, UserRepository, AuthService, EmailService, PasswordResetService, UserService, UnauthorizedException, create_access_token() (+6 more)

### Community 14 - "NotFoundException"
Cohesion: 0.11
Nodes (7): StockMovementCreate, CashMovementService, OrderService, StockMovementService, BadRequestException, NotFoundException, validate_object_id()

### Community 15 - "CustomerAccount/CustomerAccount.tsx"
Cohesion: 0.09
Nodes (51): CustomerAccount(), formatPaymentCountdown(), fulfillmentLabel(), orderStatusLabel(), orderStatusLabels, paymentLabel(), paymentLabels, paymentTimeLeft() (+43 more)

### Community 16 - "ref_react"
Cohesion: 0.07
Nodes (30): App(), confirmWhatsApp(), onCustomerAuthenticated(), openCheckout(), payWithMercadoPago(), requestCheckoutAction(), setCheckoutFields(), startCheckout() (+22 more)

### Community 17 - "CashStatus.tsx"
Cohesion: 0.08
Nodes (46): CalendarDayItem, CashStatus(), generateCalendarDays(), getStatusText(), handleDateChange(), handleShiftChange(), handleToday(), renderShiftOption() (+38 more)

### Community 18 - "ModalOrderOptions.tsx"
Cohesion: 0.09
Nodes (45): ManageOrder(), canModifyOrder(), handleCancelOrder(), handleClose(), handleEdit(), handleEditAction(), money(), orderMatchesSearch() (+37 more)

### Community 19 - "ManageOrder.tsx"
Cohesion: 0.09
Nodes (35): useAlert(), OrderFormProps, headers, ManageOrderProps, PaymentFilter, ModalOrderCancel(), Props, CancelOrderContainer (+27 more)

### Community 20 - "store/store.ts"
Cohesion: 0.08
Nodes (36): NavBar(), NavBarContainer, NavItem, NavSection, SectionLabel, SidebarFooter, SidebarScroll, TopBar (+28 more)

### Community 21 - "ModalProductStyles.ts"
Cohesion: 0.10
Nodes (44): ModalProductDelete(), ModalProductDeleteProps, ModalProductOptions(), parseOptions(), ProductExtended, BadgeProps, DeleteActions, DeleteButton (+36 more)

### Community 22 - "Account/CustomerAccount.tsx"
Cohesion: 0.10
Nodes (43): CustomerAccount(), fulfillmentLabel(), orderStatusLabel(), orderStatusLabels, paymentLabel(), paymentLabels, refundLabel(), refundLabels (+35 more)

### Community 23 - "SettingsService"
Cohesion: 0.09
Nodes (22): _effective_product(), get_public_product_ranking(), get_public_products(), get_public_promotion_ranking(), get_public_store(), get_public_unavailable_ingredients(), get_audit_retention(), get_commercial() (+14 more)

### Community 24 - "CashDayModals.tsx"
Cohesion: 0.09
Nodes (36): EditMovementField, EditMovementForm, EditMovementInput, EditMovementSaveButton, EditOrderButton, CashMovementForm(), handleSubmit(), CashMovementFormRefactorProps (+28 more)

### Community 25 - "websocketService.ts"
Cohesion: 0.07
Nodes (26): AppInitializerProps, INITIAL_LOADING_STATE, LoadingState, getClientId(), invalidateRequestCache(), AgentResponseMessage, clearTimers(), connectWebSocket() (+18 more)

### Community 26 - "ClosedStoreScreen/ClosedStoreScreen.tsx"
Cohesion: 0.08
Nodes (36): ClosedStoreScreen(), Props, ClosedScreen, RetryButton, ClosedStoreScreen(), Props, ClosedScreen, RetryButton (+28 more)

### Community 27 - "authService.ts"
Cohesion: 0.12
Nodes (34): handleLogout(), Device, SessionInitializer(), SessionInitializerProps, handleSubmit(), api, AuthRefreshError, RefreshResponse (+26 more)

### Community 28 - "app/main.py"
Cohesion: 0.10
Nodes (17): create_indexes(), create_initial_admin(), initialize_app_settings(), _audit_retention_worker(), lifespan(), _online_order_retention_worker(), root(), security_headers() (+9 more)

### Community 29 - "CustomerAccount.styles.ts"
Cohesion: 0.05
Nodes (40): AccountGrid, AccountHeading, AccountPage, ActionButton, Badge, CardRefundButton, DetailActions, DetailBlock (+32 more)

### Community 30 - "ManagePromotions.tsx"
Cohesion: 0.10
Nodes (35): AddPromotion(), DeleteAction, formatDate(), getSearchableValues(), ManagePromotionProps, ManagePromotions, ModalMode, normalizeSearch() (+27 more)

### Community 31 - "dependencies/auth.py"
Cohesion: 0.09
Nodes (22): require_admin(), require_admin_credentials_update(), ArcaConfigUpdate, create_draft(), _get_config(), InvoiceDraft, list_invoices(), status() (+14 more)

### Community 32 - "CashDay.tsx"
Cohesion: 0.08
Nodes (26): ActiveTab, CashDay(), handleCreateCash(), handleCreateMovement(), handleDeleteMovement(), handleSubmitCloseCash(), handleSubmitEditMovement(), CashDayProps (+18 more)

### Community 33 - "notifications.py"
Cohesion: 0.11
Nodes (21): delete_management_subscription(), delete_notification(), delete_subscription(), notification_history(), NotificationPayload, notify_management_order_created(), public_key(), PushSubscription (+13 more)

### Community 34 - "PromotionForm.tsx"
Cohesion: 0.14
Nodes (34): PromotionForm(), getGroupName(), toggleProduct(), PromotionValidationAlert(), AddItemButton, CategorySelect, EmptyProductsMessage, ErrorText (+26 more)

### Community 35 - "money"
Cohesion: 0.11
Nodes (22): Backdrop, Panel, PromotionChoiceModal(), Promotions(), PromotionCard, PromotionGrid, PromotionSection, GroupSelection (+14 more)

### Community 36 - "print_agents.py"
Cohesion: 0.10
Nodes (17): _cloudinary_config(), delete_image(), migrate_legacy_images(), upload_image(), connect_agent(), create_pairing_code(), delete_agent(), digest() (+9 more)

### Community 37 - "publicApi.ts"
Cohesion: 0.12
Nodes (31): deleteAccount(), logout(), saveProfile(), submit(), submitPasswordChange(), submitRefund(), getApiError(), deleteAccount() (+23 more)

### Community 38 - "types/store.ts"
Cohesion: 0.13
Nodes (20): StoreOverlaysProps, StoreOverlaysProps, sameData(), useStore(), getStoreProducts(), getUnavailableIngredients(), getStorePromotions(), baseURL (+12 more)

### Community 39 - "ProductForm.tsx"
Cohesion: 0.12
Nodes (26): formatCategory(), getIngredients(), normalizeText(), ProductForm(), ProductFormValidationAlert(), CategorySuggestion, CategorySuggestions, ErrorText (+18 more)

### Community 40 - "CashRegister.tsx"
Cohesion: 0.11
Nodes (28): getDateOnly(), ActiveTab, CashRegister(), handleGoToOpenCash(), CashRegisterItem, CashRegisterNotice, CashRegisterNoticeContent, CashRegisterNoticeDetail (+20 more)

### Community 41 - "SettingsStore.tsx"
Cohesion: 0.12
Nodes (25): colorLabels, defaults, normalizeConfig(), SettingsStore(), StoreConfig, StoreConfiguration(), saveSection(), update() (+17 more)

### Community 42 - "FrontEnd/package.json"
Cohesion: 0.10
Nodes (29): devDependencies, eslint@^10.8.0, @eslint/js@^10.0.1, eslint-plugin-react-hooks@^7.1.1, eslint-plugin-react-refresh@^0.5.3, globals@^17.7.0, @types/node@^24.13.3, @types/react@^19.2.17 (+21 more)

### Community 43 - "ModalOrderCreate.tsx"
Cohesion: 0.15
Nodes (27): AppliedPromotion, ModalOrderCreate(), findPromotionMatch(), getAppliedPromotions(), getPromotionConflicts(), PromotionMatch, CreateOrderButton, MainOrder (+19 more)

### Community 44 - "FrontEnd-Store/package.json"
Cohesion: 0.09
Nodes (30): dependencies, axios@^1.19.0, @phosphor-icons/react@^2.1.10, react@^19.2.8, react-dom@^19.2.8, styled-components@^6.5.3, devDependencies, @types/react@^19.2.17 (+22 more)

### Community 45 - "Product.ts"
Cohesion: 0.11
Nodes (23): BulkProductEditorProps, ModalProductEdit(), ModalProductEditProps, ModalProductOptionsProps, ModalProductStock(), ModalProductStockProps, buildProductsTicket(), centerText() (+15 more)

### Community 46 - "Orders.tsx"
Cohesion: 0.11
Nodes (24): StatusButton, Orders(), CashBlockedActions, CashBlockedCancelButton, CashBlockedCloseButton, CashBlockedConfirmButton, CashBlockedContent, CashBlockedDetailRow (+16 more)

### Community 47 - "StoreCustomers.tsx"
Cohesion: 0.15
Nodes (27): date(), money(), payments, refunds, statuses, StoreCustomers(), cancelRefund(), loadOrders() (+19 more)

### Community 48 - "Layout/StoreOverlays.tsx"
Cohesion: 0.11
Nodes (18): Props, SaveCustomerPrompt(), Card, Shade, Backdrop, Box, ClosedStoreModal(), Backdrop (+10 more)

### Community 50 - "Routes.tsx"
Cohesion: 0.15
Nodes (20): ManagePromotionRef, ProtectedRoute(), Router(), SettingsStorePage(), NewOrderPage(), NewOrderPageProps, NewOrderPageContent, NewOrderPageFooter (+12 more)

### Community 51 - "SettingsArca.tsx"
Cohesion: 0.12
Nodes (25): ArcaStatus, FormState, initialForm, SettingsArca(), load(), saveConfig(), testConnection(), uploadFiles() (+17 more)

### Community 52 - "StorePageContent.tsx"
Cohesion: 0.14
Nodes (18): BottomNavigation(), Bar, Item, BottomNavigation(), StoreView, Bar, Item, StoreFooter() (+10 more)

### Community 53 - "StoreOverlays/StoreOverlays.tsx"
Cohesion: 0.11
Nodes (18): Backdrop, Box, ClosedStoreModal(), Backdrop, Dialog, RefreshStoreModal(), Props, SaveCustomerPrompt() (+10 more)

### Community 54 - "arca_security_service.py"
Cohesion: 0.14
Nodes (14): issue_invoice(), test_connection(), upload_credentials(), ArcaSecurityError, decrypt_bytes(), encrypt_bytes(), _encryption_key(), validate_certificate_pair() (+6 more)

### Community 55 - "StockForm.tsx"
Cohesion: 0.16
Nodes (23): StockForm(), ErrorText, FormGroup, MovementButton, MovementButtonProps, MovementContainer, MovementIcon, MovementLabel (+15 more)

### Community 56 - "ProcessingOverlay"
Cohesion: 0.10
Nodes (24): LoadingItem, LoadingScreen(), LoadingScreenProps, Brand, BrandSubtitle, Container, Content, LoadingScreenLayout (+16 more)

### Community 57 - "ProductModal.styles.ts"
Cohesion: 0.07
Nodes (27): AddButton, CloseButton, DialogProductImage, FormSection, ImageFallback, ModalContent, ModalFooter, ModalHeader (+19 more)

### Community 58 - "ref_styled_components"
Cohesion: 0.07
Nodes (17): ProtectedLoading, ProtectedLoadingText, ProtectedSpinner, rotate, SearchInputContainer, Bar, Item, CategoryButton (+9 more)

### Community 59 - "FrontEnd-Store/src/utils/icons.ts"
Cohesion: 0.14
Nodes (19): CardLoading(), Props, LoadingCard, LoadingIcon, LoadingMessage, LoadingProgress, LoadingRing, LoadingTrack (+11 more)

### Community 60 - "store.py"
Cohesion: 0.16
Nodes (19): access_store_customer(), cancel_online_order_refund_request(), cancel_store_customer_order(), change_store_customer_password(), create_online_order(), delete_store_customer_account(), get_store_configuration(), get_store_customer_me() (+11 more)

### Community 61 - "printAgentService.ts"
Cohesion: 0.12
Nodes (23): handleCancelJob(), handleOpenQueueWindows(), runDiagnostic(), selectWorkTab(), PrintConfig, PrinterStatus, PrintHistory, PrintJob (+15 more)

### Community 62 - "Invoicing.tsx"
Cohesion: 0.14
Nodes (23): Invoice, Invoicing(), createDraft(), money(), Status, InvoiceActions, InvoiceAlert, InvoiceBadge (+15 more)

### Community 63 - "routes/auth.py"
Cohesion: 0.20
Nodes (15): forgot_password(), get_me(), login(), logout(), refresh(), reset_password(), reset_status(), verify_reset_code() (+7 more)

### Community 64 - "Notifications.tsx"
Cohesion: 0.17
Nodes (18): decodeVapidKey(), isInstalledPwa(), isMobileDevice(), ManagementPushSetup(), toggle(), Category, NotificationRecord, Notifications() (+10 more)

### Community 65 - "Page.tsx"
Cohesion: 0.17
Nodes (17): StoreView, Page(), PageProps, ProductList, Selection, StoreData, PageContainer, Promotions() (+9 more)

### Community 66 - "ProductsForOrder.tsx"
Cohesion: 0.18
Nodes (17): ProductsForOrder(), closeGarnishModal(), confirmGarnish(), CategorySelect, GarnishModal, ModalOverlay, ProductCard, ProductGrid (+9 more)

### Community 67 - "HeroSection.styles.ts"
Cohesion: 0.09
Nodes (22): actionBase, CardFootnote, Hero, HeroActions, HeroBackdrop, HeroDescription, HeroEyebrow, HeroLayout (+14 more)

### Community 68 - "store_schema.py"
Cohesion: 0.15
Nodes (10): OnlineOrderCreate, OnlineOrderItem, OnlineOrderStatusUpdate, StoreConfigurationUpdate, StoreCustomerCreate, StoreCustomerLogin, StoreCustomerPasswordChange, StoreCustomerUpdate (+2 more)

### Community 69 - "ManageProducts.tsx"
Cohesion: 0.16
Nodes (17): AddProduct(), ManageProducts, ManageProductsProps, ManageProductsRef, ModalMode, PrintProducts(), AddProductButton, ContainerManageProducts (+9 more)

### Community 70 - "PageHeaders.tsx"
Cohesion: 0.24
Nodes (20): PageHeader(), handleLogout(), PageHeaderProps, Actions, Breadcrumb, BreadcrumbSeparator, CashStatusHeaderSlot, CurrentPage (+12 more)

### Community 71 - "ProductGrid/ProductGrid.tsx"
Cohesion: 0.16
Nodes (13): FeaturedSection(), Props, FeaturedWrap, ProductGrid(), Props, Grid, FeaturedSection(), Props (+5 more)

### Community 72 - "CloseCashForm.tsx"
Cohesion: 0.17
Nodes (16): CloseCashForm(), CloseCashFormRefactorProps, ButtonContainer, ErrorMessage, FormContainer, FormGroup, Input, Label (+8 more)

### Community 73 - "BulkProductEditor.tsx"
Cohesion: 0.20
Nodes (16): BulkProductEditor(), saveChanges(), ProductDraft, BulkEditorButton, BulkEditorContainer, BulkEditorFooterActions, BulkEditorFooterSummary, BulkEditorListRow (+8 more)

### Community 74 - "getAxiosErrorMessage"
Cohesion: 0.22
Nodes (19): handleDiscoverPrinters(), handlePrinterChange(), handleReprintOrder(), handleSaveConfig(), handleTestPrinter(), loadInitialData(), refreshPrinterStatus(), getAxiosErrorMessage() (+11 more)

### Community 75 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 76 - "InitialAdminCredentials.tsx"
Cohesion: 0.20
Nodes (18): CurrentUser, InitialAdminCredentials(), handleSubmit(), InitialCredentialsButton, InitialCredentialsCard, InitialCredentialsError, InitialCredentialsForm, InitialCredentialsGrid (+10 more)

### Community 77 - "ProductCard.styles.ts"
Cohesion: 0.11
Nodes (18): AddButton, Card, DiscountBadge, ImageWrap, NoPhotoBadge, OldPrice, Price, PriceRow (+10 more)

### Community 78 - "OpenCashForm.tsx"
Cohesion: 0.18
Nodes (14): formik@^2.4.9, OpenCashForm(), OpenCashFormRefactorProps, ErrorText, FormActions, FormContainer, FormGroup, FormStyles (+6 more)

### Community 79 - "ModalForm"
Cohesion: 0.27
Nodes (16): ModalForm(), ModalFormProps, CancelButton, CloseButton, FooterActions, FooterControls, HeaderIcon, HeaderIdentity (+8 more)

### Community 80 - "OnlineOrders.tsx"
Cohesion: 0.20
Nodes (12): labels, money(), OnlineOrder, OnlineOrders(), OnlineOrderCard, OnlineOrderGrid, OnlineOrdersWrap, StatusSelect (+4 more)

### Community 81 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, jsx, lib, module, moduleDetection, moduleResolution, noEmit (+9 more)

### Community 82 - "OrderConfigurationModals.tsx"
Cohesion: 0.28
Nodes (14): DetailsType, OrderConfigurationModals(), Props, AcceptButton, DataSection, DetailsPanel, DiscountTypeButton, DiscountTypeButtons (+6 more)

### Community 83 - "Promotion"
Cohesion: 0.19
Nodes (13): ModalPromotionDeleteProps, Props, ModalPromotionOptions(), normalize(), Props, PromotionInfo, PromotionItem, PromotionItems (+5 more)

### Community 84 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 85 - "PromotionService"
Cohesion: 0.23
Nodes (4): DeletionGuardService, ProductService, PromotionService, ConflictException

### Community 86 - "dependencies"
Cohesion: 0.12
Nodes (16): dependencies, axios@^1.19.0, @phosphor-icons/react@^2.1.10, react@^19.2.8, react-dom@^19.2.8, react-redux@^9.3.0, react-router-dom@^7.18.2, @reduxjs/toolkit@^2.12.0 (+8 more)

### Community 87 - "AlertContext.tsx"
Cohesion: 0.24
Nodes (13): Alert(), AlertProps, AlertType, AlertContainer, AlertIcon, AlertMessage, CloseButton, slideIn (+5 more)

### Community 88 - "TimePicker"
Cohesion: 0.23
Nodes (10): TimePicker(), handleBlur(), handleTextChange(), TimePickerProps, TimePickerContainer, TimePickerIcon, TimePickerNativeInput, TimePickerTextInput (+2 more)

### Community 89 - "Home.tsx"
Cohesion: 0.15
Nodes (6): ActivityEntry, ActivityTone, currency(), getGreeting(), Home(), localDateKey()

### Community 90 - "Catalog/PromotionBuilderModal.tsx"
Cohesion: 0.24
Nodes (10): GroupSelection, PromotionBuilderModal(), Props, PromoBackdrop, PromoDialog, PromoFooter, PromoGroup, PromoGroups (+2 more)

### Community 91 - "StoreCustomerService"
Cohesion: 0.30
Nodes (3): StoreCustomerService, access_store_customer(), register_store_customer()

### Community 92 - "🖥️ Frontend — Boutique de Sabores"
Cohesion: 0.14
Nodes (13): 🧠 Estado e inicialización, 🎨 Estilos y componentes, 🖥️ Frontend — Boutique de Sabores, 🚀 Instalación y ejecución, 🔌 Integración con la API, Interfaz web de gestión, 📌 Objetivo, 📁 Organización de `src/` (+5 more)

### Community 93 - "ButtonStyles.ts"
Cohesion: 0.25
Nodes (10): DataTableProps, ListTable(), CardTable, ContainerRows, OrdersTableHeader, TableButton, TableHeader, TableRow (+2 more)

### Community 94 - "UserForm.tsx"
Cohesion: 0.24
Nodes (11): UserForm(), UserFormProps, CancelButton, ErrorText, FormActions, FormContainer, FormGroup, SubmitButton (+3 more)

### Community 95 - "Promotion.ts"
Cohesion: 0.18
Nodes (10): getPromotionInitialValues(), PromotionSchema, PromotionCreate, PromotionFormProps, PromotionFormValues, PromotionItem, PromotionItemInput, PromotionUpdate (+2 more)

### Community 96 - "NotificationsOptIn.tsx"
Cohesion: 0.27
Nodes (12): decodeVapidKey(), getErrorMessage(), isInstalledPwa(), isMobileDevice(), NotificationsOptIn(), toggleNotifications(), PushKeyResponse, StatusKind (+4 more)

### Community 97 - "AuthContext.tsx"
Cohesion: 0.21
Nodes (8): setAccessToken(), AuthContext, AuthContextType, AuthProvider(), login(), logout(), AuthProviderProps, User

### Community 98 - "ModalPrintFalse.tsx"
Cohesion: 0.32
Nodes (10): ModalPrintFalse(), PrintFalseProps, PrintStatusBadge, PrintStatusContainer, PrintStatusDescription, PrintStatusIcon, PrintStatusIndicator, PrintStatusTitle (+2 more)

### Community 99 - "Login.tsx"
Cohesion: 0.38
Nodes (10): Login(), LoginButton, LoginCard, LoginContainer, LoginForm, LoginInput, LoginLabel, LoginLogo (+2 more)

### Community 101 - "Catalog.styles.ts"
Cohesion: 0.17
Nodes (11): AvailabilityToggle, CatalogToolbar, CatalogTop, ClearFilters, Content, ResultCount, SearchBox, SectionSubtitle (+3 more)

### Community 102 - "StoreHeader.styles.ts"
Cohesion: 0.17
Nodes (11): AccountButton, Brand, BrandMark, CartButton, CartCount, DesktopNav, Header, HeaderActions (+3 more)

### Community 103 - "FrontEnd/src/components/CardLoading/CardLoading.tsx"
Cohesion: 0.40
Nodes (9): CardLoading(), Props, LoadingCard, LoadingIcon, LoadingMessage, LoadingProgress, LoadingRing, LoadingTrack (+1 more)

### Community 104 - "SettingsStoreContact.tsx"
Cohesion: 0.40
Nodes (9): SettingsStoreContact(), save(), StoreContactActions, StoreContactCopy, StoreContactForm, StoreContactMessage, StoreContactPanel, getEstablishmentSettingsAPI (+1 more)

### Community 105 - "MAG Print Agent universal — despliegue"
Cohesion: 0.20
Nodes (9): Backend, Contrato común de los tres proyectos, Crear el instalador universal en Windows, Despliegue y prueba de vinculación, Frontend de Gestión, Límites operativos, MAG Print Agent, MAG Print Agent universal — despliegue (+1 more)

### Community 106 - "MAG Print Agent universal — despliegue"
Cohesion: 0.20
Nodes (9): Backend, Contrato común de los tres proyectos, Crear el instalador universal en Windows, Despliegue y prueba de vinculación, Frontend de Gestión, Límites operativos, MAG Print Agent, MAG Print Agent universal — despliegue (+1 more)

### Community 107 - "ref_phosphor_icons_react"
Cohesion: 0.31
Nodes (5): Layout(), LayoutContainer, InstallPromptEvent, isInstalled(), PWAInstall()

### Community 108 - "renderReadableData"
Cohesion: 0.20
Nodes (10): readableLabel(), readableValue(), renderReadableData(), ApiActionMessage, ApiInfoLabel, ApiInfoList, ApiInfoRow, ApiInfoValue (+2 more)

### Community 109 - "MAG Print Agent universal — despliegue"
Cohesion: 0.20
Nodes (9): Backend, Contrato común de los tres proyectos, Crear el instalador universal en Windows, Despliegue y prueba de vinculación, Frontend de Gestión, Límites operativos, MAG Print Agent, MAG Print Agent universal — despliegue (+1 more)

### Community 110 - "Boutique de Sabores — FrontEnd Store"
Cohesion: 0.20
Nodes (9): API utilizada, Boutique de Sabores — FrontEnd Store, Cuenta de cliente y compras como invitado, Funcionalidades, Instalación local, Pago online, Reembolsos, Requisitos (+1 more)

### Community 112 - "buildOrderTicket"
Cohesion: 0.42
Nodes (8): handlePrint(), buildOrderTicket(), formatDate(), formatMoney(), formatProductLine(), formatTime(), getPaymentMethod(), getPaymentStatus()

### Community 113 - "FrontEnd/src/main.tsx"
Cohesion: 0.31
Nodes (5): GlobalConfigInputs(), GlobalStyles, InputStyles, store, PhosphorIconStyles

### Community 114 - "FrontEnd Store — navegación por secciones, cuenta e historial"
Cohesion: 0.22
Nodes (8): Cuenta, FrontEnd Store — navegación por secciones, cuenta e historial, Historial, Inicio y destacados, Instalación, Navegación, Variables, Verificación pendiente en el entorno del proyecto

### Community 116 - "BoutiqueSabores Backend — cambios aplicados"
Cohesion: 0.25
Nodes (7): 2. Corrección de historial por teléfono, 3. CORS, 4. Verificaciones ejecutadas, 5. Importante: alcance de la refactorización, 6. Prueba manual recomendada, 7. Seguridad, BoutiqueSabores Backend — cambios aplicados

### Community 117 - "CardLoading.styles.ts"
Cohesion: 0.25
Nodes (7): LoadingCard, LoadingIcon, LoadingMessage, LoadingProgress, LoadingRing, LoadingTrack, spin

### Community 118 - "CartDrawer.styles.ts"
Cohesion: 0.25
Nodes (7): CartDrawerPanel, CartFooter, CartImagePlaceholder, CartItemRow, CartItems, InlineNotice, QuantityControl

### Community 119 - "PromotionBuilderModal.styles.ts"
Cohesion: 0.25
Nodes (7): PromoBackdrop, PromoDialog, PromoFooter, PromoGroup, PromoGroups, PromoHeader, PromoProductRow

### Community 121 - "store_customer_admin_service.py"
Cohesion: 0.67
Nodes (5): _date(), _digits(), list_customer_phones(), list_orders_for_phone(), _order_payload()

### Community 122 - "Seguridad, cuentas y notificaciones PWA"
Cohesion: 0.29
Nodes (6): Cuentas de clientes del Store, Notificaciones, Protección y límites, PWA e instalación, Seguridad, cuentas y notificaciones PWA, Variables por proyecto

### Community 123 - "Store sin OTP (OTP preparado, desactivado)"
Cohesion: 0.29
Nodes (6): Advertencia de seguridad, Comportamiento actual, Configuración, Endpoints de cuenta, OTP reservado para una futura etapa, Store sin OTP (OTP preparado, desactivado)

### Community 124 - "Seguridad, cuentas y notificaciones PWA"
Cohesion: 0.29
Nodes (6): Cuentas de clientes del Store, Notificaciones, Protección y límites, PWA e instalación, Seguridad, cuentas y notificaciones PWA, Variables por proyecto

### Community 126 - "loadResetStatus"
Cohesion: 0.19
Nodes (7): applyResetStatus(), handleSendCode(), handleVerifyCode(), loadResetStatus(), ForgotPassword(), GetResetStatus(), VerifyCode()

### Community 127 - "Seguridad, cuentas y notificaciones PWA"
Cohesion: 0.29
Nodes (6): Cuentas de clientes del Store, Notificaciones, Protección y límites, PWA e instalación, Seguridad, cuentas y notificaciones PWA, Variables por proyecto

### Community 128 - "FrontEnd Store — estructura y sincronización"
Cohesion: 0.29
Nodes (6): Configuración, FrontEnd Store — estructura y sincronización, Servicios, Sincronización con Gestión, Tema visual, Verificación

### Community 130 - "password_reset_schema.py"
Cohesion: 0.53
Nodes (4): ForgotPasswordRequest, PasswordResetCreate, ResetPasswordRequest, VerifyResetCodeRequest

### Community 131 - "CLAUDE.md"
Cohesion: 0.33
Nodes (4): Backend Development (`BackEnd/`), Commands, Frontend Development, High-Level Architecture & Structure

### Community 132 - "Portal.tsx"
Cohesion: 0.60
Nodes (4): Portal(), PortalProps, ModalOverlay, ModalSurface

### Community 133 - "printAgentBase.ts"
Cohesion: 0.40
Nodes (3): handleFullRefresh(), finishPrintAgentManualRefresh(), resetPrintAgentConnection()

### Community 134 - "Cambios FrontEnd Store – noviembre 2026"
Cohesion: 0.33
Nodes (5): Cambios FrontEnd Store – noviembre 2026, Cambios incluidos, Contratos de API utilizados, Nota sobre el teléfono, Prueba local

### Community 135 - "Integración del Front Store con Gestión y Backend"
Cohesion: 0.33
Nodes (5): Acciones sincronizadas desde Gestión, Configurar el Backend, Ejecutar en Windows, Integración del Front Store con Gestión y Backend, Separación por comercio

### Community 136 - "FrontEnd Store — estructura refactorizada"
Cohesion: 0.33
Nodes (5): Convenciones, Endpoints públicos conservados, Estructura principal, FrontEnd Store — estructura refactorizada, Instalación y validación

### Community 137 - "Catalog/CategoryFilter.tsx"
Cohesion: 0.60
Nodes (4): CategoryFilter(), Props, CategoryButton, CategoryRail

### Community 138 - "StoreFooter.styles.ts"
Cohesion: 0.33
Nodes (5): Footer, FooterBottom, FooterBrand, FooterContact, FooterMain

### Community 139 - "Rankings y destacados del Store"
Cohesion: 0.40
Nodes (4): Configuración, Criterio de ventas, Endpoints de consulta analítica, Rankings y destacados del Store

### Community 140 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, preview

### Community 141 - "LoadingScreen.styles.ts"
Cohesion: 0.40
Nodes (4): Loading, LoadingPage, pulse, spin

### Community 144 - "BoutiqueSabores Backend"
Cohesion: 0.50
Nodes (3): BoutiqueSabores Backend, Estructura principal, Instalación local

### Community 145 - "FrontEnd-Store/src/vite-env.d.ts"
Cohesion: 0.50
Nodes (3): ImportMeta, ImportMetaEnv, *.svg

## Knowledge Gaps
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react-redux` connect `ManageOrder.tsx` to `HistoryCash.tsx`, `OrderForm.tsx`, `SettingsGeneral.tsx`, `PrintStatusModal.tsx`, `CashStatus.tsx`, `store/store.ts`, `CashDayModals.tsx`, `websocketService.ts`, `authService.ts`, `ManagePromotions.tsx`, `CashDay.tsx`, `PromotionForm.tsx`, `ProductForm.tsx`, `CashRegister.tsx`, `SettingsStore.tsx`, `FrontEnd/package.json`, `ModalOrderCreate.tsx`, `Orders.tsx`, `Routes.tsx`, `StockForm.tsx`, `Invoicing.tsx`, `ProductsForOrder.tsx`, `ManageProducts.tsx`, `BulkProductEditor.tsx`, `getAxiosErrorMessage`, `InitialAdminCredentials.tsx`, `OpenCashForm.tsx`, `OnlineOrders.tsx`, `dependencies`, `Home.tsx`, `Login.tsx`, `FrontEnd/src/main.tsx`?**
  _High betweenness centrality (0.022) - this node is a cross-community bridge._
- **Should `ManageUser.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.049021336624933874 - nodes in this community are weakly interconnected._
- **Why does `money()` connect `money` to `Product/ProductModal.tsx`, `ProductModal/ProductModal.tsx`, `AppStyles.ts`, `CustomerAccount/CustomerAccount.tsx`, `Account/CustomerAccount.tsx`, `Layout/StoreOverlays.tsx`, `StoreOverlays/StoreOverlays.tsx`, `Page.tsx`, `Catalog/PromotionBuilderModal.tsx`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **Should `HistoryCash.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05115758028379388 - nodes in this community are weakly interconnected._
- **Why does `Catalog()` connect `ProductModal/ProductModal.tsx` to `StorePageContent.tsx`, `Page.tsx`, `ProductGrid/ProductGrid.tsx`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **Should `store_service.py` be split into smaller, more focused modules?**
  _Cohesion score 0.06328592042877758 - nodes in this community are weakly interconnected._
- **Should `broadcast_change` be split into smaller, more focused modules?**
  _Cohesion score 0.049247606019151846 - nodes in this community are weakly interconnected._