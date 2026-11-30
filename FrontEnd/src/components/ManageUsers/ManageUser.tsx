import ProcessingOverlay from "../ProcessingOverlay/ProcessingOverlay.tsx";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import {
  CheckIcon,
  CheckCircleIcon,
  CaretRightIcon,
  CaretLeftIcon,
  EnvelopeIcon,
  LockIcon,
  PaperPlaneTiltIcon,
  ShieldCheckIcon,
  UserIcon,
  UserGearIcon,
  UserMinusIcon,
  PlusIcon,
  UsersIcon
} from "@phosphor-icons/react";

import {
  UserPlusIcon
} from "@phosphor-icons/react";

import {
  getUsersAPI,
  updateUserAPI,
  type SystemUser,
} from "../../services/userService.ts";

import {
  ForgotPassword,
  VerifyCode,
  ResetPassword,
  GetResetStatus,
  type ResetStatus,
} from "../../services/authService.ts";

import { getAxiosErrorMessage } from "../Utils/ErrorAxios.tsx";

import {
  EyeIcon
} from "@phosphor-icons/react";
import {
  EyeSlashIcon
} from "@phosphor-icons/react";

import {
  ManageUserPage,
  EditorPanelHeading,
  EditorPanelTitle,
  EditorPanelSubtitle,
  Filters,
  FilterButton,
  MainLayout,
  UsersPanel,
  UsersPanelHeader,
  UsersPanelActions,
  CreateUserButton,
  UsersPanelTitle,
  UsersPanelSubtitle,
  UsersList,
  UserRow,
  UserAvatar,
  UserMain,
  UserName,
  UserEmail,
  UserMeta,
  UserRole,
  UserStatus,
  SelectedIndicator,
  EmptyState,
  EditorPanel,
  EditorHeader,
  EditorUser,
  EditorAvatar,
  EditorUserInfo,
  EditorUserName,
  EditorUserRole,
  Section,
  SectionHeader,
  SectionIcon,
  SectionTitle,
  SectionDescription,
  FormGrid,
  FormGroup,
  Label,
  Input,
  Select,
  SecurityCard,
  SecurityHeader,
  SecurityIcon,
  SecurityText,
  SecurityTitle,
  SecurityDescription,
  SecuritySteps,
  SecurityStep,
  SecurityStepNumber,
  SecurityStepText,
  SendCodeButton,
  CodeArea,
  CodeHeader,
  CodeStatus,
  CodeInputs,
  CodeInput,
  VerifyCodeButton,
  ResendButton,
  SecuritySuccess,
  PasswordArea,
  PasswordInput,
  PasswordState,
  PasswordStateIcon,
  PasswordStateText,
  StatusCard,
  StatusIcon,
  StatusContent,
  StatusTitle,
  StatusDescription,
  StatusArrow,
  EditorFooter,
  CancelButton,
  SaveButton,
  LoadingState,
  ErrorMessage,
  SuccessMessage,
  ContainerSectionInfo,
} from "./ManageUserStyles.ts";
import UserForm from "../Forms/UserForm/UserForm.tsx";
import InitialAdminCredentials from "./InitialAdminCredentials.tsx";

type StatusFilter = "all" | "active" | "inactive";

type SecurityStep =
  | "idle"
  | "sending"
  | "code-sent"
  | "verifying"
  | "verified"
  | "changing";

const SELECTED_USER_STORAGE_KEY = "boutique-selected-user";

interface ManageUserProps {
  forceCredentialUpdate?: boolean;
}

const ManageUser = ({ forceCredentialUpdate = false }: ManageUserProps) => {
  const [isMobile, setIsMobile] = useState(false);

  const [users, setUsers] = useState<SystemUser[]>([]);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const [selectedUser, setSelectedUser] = useState<SystemUser | null>(null);

  const [isCreatingUser, setIsCreatingUser] = useState(false);

  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(true);

  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [securityStep, setSecurityStep] = useState<SecurityStep>("idle");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadingResetStatus, setLoadingResetStatus] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const [success, setSuccess] = useState<string | null>(null);

  const codeInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const editorPanelRef = useRef<HTMLElement>(null);

  const scrollToUserEditor = (_editor: "create" | "edit") => {
                                                                 
                                                             
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const editor = editorPanelRef.current;

        if (!editor) return;

        if (isMobile) {
          editor.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
          return;
        }

        editor.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  };

  const scrollModalToTop = () => {
    window.requestAnimationFrame(() => {
      const editor = editorPanelRef.current;

      if (!editor) return;

      if (isMobile) {
        editor.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        return;
      }

      editor.scrollTo({ top: 0, behavior: "smooth" });
    });
  };

    
                                                              
                                   
                                                              
     

  const saveSelectedUser = (user: SystemUser) => {
    localStorage.setItem(
      SELECTED_USER_STORAGE_KEY,
      JSON.stringify({
        id: user.id,
        email: user.email,
      }),
    );
  };

  const clearSelectedUserStorage = () => {
    localStorage.removeItem(SELECTED_USER_STORAGE_KEY);
  };

    
                                                              
                   
                                                              
     

  const resetSecurity = () => {
    setCode("");
    setPassword("");
    setSecurityStep("idle");
    setShowPassword(false);
  };

  const applyResetStatus = (resetStatus: ResetStatus) => {
    switch (resetStatus) {
      case "pending":
        setCode("");
        setPassword("");
        setSecurityStep("code-sent");

        setError(null);

        setSuccess(
          "Hay un código de recuperación pendiente. Ingresá el código recibido por email.",
        );

        break;

      case "verified":
        setCode("");
        setPassword("");
        setSecurityStep("idle");
        setShowPassword(false);

        setError(null);

        setSuccess(
          "La verificación anterior quedó abierta, pero por seguridad necesitás solicitar un nuevo código.",
        );

        break;

      case "completed":
        setSecurityStep("idle");

        setCode("");
        setPassword("");
        setShowPassword(false);

        setError(null);

        setSuccess("El proceso de recuperación ya fue completado.");

        break;

      case "expired":
        setSecurityStep("idle");

        setCode("");
        setPassword("");
        setShowPassword(false);

        setError("El código de recuperación expiró. Solicitá uno nuevo.");

        break;

      case "none":
      default:
        setSecurityStep("idle");

        setCode("");
        setPassword("");
        setShowPassword(false);

        break;
    }
  };

    
                                                              
                                     
                                                              
     

  const loadResetStatus = async (userEmail: string) => {
    if (!userEmail.trim()) {
      return;
    }

    try {
      setLoadingResetStatus(true);

      const resetStatus = await GetResetStatus(userEmail.trim());

      applyResetStatus(resetStatus);
    } catch (error) {
      console.error("Error consultando estado de recuperación:", error);

      setError(
        getAxiosErrorMessage(error) ||
          "No se pudo consultar el estado de recuperación.",
      );

      setSecurityStep("idle");
    } finally {
      setLoadingResetStatus(false);
    }
  };

    
                                                              
                    
                                                              
     

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getUsersAPI();

      setUsers(data);

        
                                                     
                                     
         

      const storedUser = localStorage.getItem(SELECTED_USER_STORAGE_KEY);

      if (storedUser) {
        try {
          const parsed = JSON.parse(storedUser) as {
            id?: string;
            email?: string;
          };

          const restoredUser = data.find((user) => user.id === parsed.id);

          if (restoredUser) {
            setSelectedUser(restoredUser);

            setUsername(restoredUser.username);

            setRole(restoredUser.role);

            setEmail(restoredUser.email);

            setStatus(restoredUser.status);

            await loadResetStatus(restoredUser.email);
          } else if (data.length > 0) {
            const firstUser = data[0];
            setSelectedUser(firstUser);
            setUsername(firstUser.username);
            setRole(firstUser.role);
            setEmail(firstUser.email);
            setStatus(firstUser.status);
            saveSelectedUser(firstUser);
            await loadResetStatus(firstUser.email);
          } else {
            clearSelectedUserStorage();
          }
        } catch (error) {
          console.error("Error restaurando usuario seleccionado:", error);

          clearSelectedUserStorage();
        }
      } else if (data.length > 0) {
        const firstUser = data[0];
        setSelectedUser(firstUser);
        setUsername(firstUser.username);
        setRole(firstUser.role);
        setEmail(firstUser.email);
        setStatus(firstUser.status);
        saveSelectedUser(firstUser);
        await loadResetStatus(firstUser.email);
      }
    } catch (error) {
      console.error("Error cargando usuarios:", error);

      setError("No se pudieron cargar los usuarios.");
    } finally {
      setLoading(false);
    }
  };

    
                                                              
          
                                                              
     

  useEffect(() => {
    if (!forceCredentialUpdate) {
      void loadUsers();
    }
  }, [forceCredentialUpdate]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1000px)");

    const updateIsMobile = () => {
      setIsMobile(mediaQuery.matches);
    };

    updateIsMobile();

    mediaQuery.addEventListener("change", updateIsMobile);

    return () => {
      mediaQuery.removeEventListener("change", updateIsMobile);
    };
  }, []);

    
                                                              
            
                                                              
     

  const filteredUsers = useMemo(() => {
    if (statusFilter === "active") {
      return users.filter((user) => user.status);
    }

    if (statusFilter === "inactive") {
      return users.filter((user) => !user.status);
    }

    return users;
  }, [users, statusFilter]);

    
                                                              
                  
                                                              
     

  const handleCreateUser = () => {
    setSelectedUser(null);

    clearSelectedUserStorage();

    setUsername("");
    setRole("employee");
    setEmail("");
    setStatus(true);

    resetSecurity();

    setError(null);
    setSuccess(null);

    setIsCreatingUser(true);

    scrollToUserEditor("create");
  };

    
                                                              
                   
                                                              
     

  const handleUserCreated = (newUser: SystemUser) => {
    setUsers((currentUsers) => [...currentUsers, newUser]);

    setSelectedUser(newUser);

    setUsername(newUser.username);

    setRole(newUser.role);

    setEmail(newUser.email);

    setStatus(newUser.status);

    saveSelectedUser(newUser);

    setIsCreatingUser(false);

    setSuccess("El usuario fue creado correctamente.");

    scrollModalToTop();

    window.setTimeout(() => {
      setSuccess(null);
    }, 3500);
  };

    
                                                              
                        
                                                              
     

  const handleSelectUser = async (user: SystemUser) => {
    setIsCreatingUser(false);

    setSelectedUser(user);

    setUsername(user.username);
    setRole(user.role);
    setEmail(user.email);
    setStatus(user.status);

    resetSecurity();

    setError(null);
    setSuccess(null);

    saveSelectedUser(user);

                                                                                   
    scrollToUserEditor("edit");
    await loadResetStatus(user.email);
  };

    
                                                              
             
                                                              
     

  const handleCancelEdit = () => {
    setSelectedUser(null);

    setIsCreatingUser(false);

    setUsername("");
    setRole("");
    setEmail("");
    setStatus(true);

    resetSecurity();

    setError(null);
    setSuccess(null);

    clearSelectedUserStorage();
  };

  const handleSave = async () => {
    if (!selectedUser) {
      return;
    }

    if (!username.trim()) {
      setError("El username es obligatorio.");

      return;
    }

    if (!email.trim()) {
      setError("El email es obligatorio.");

      return;
    }

    if (!role.trim()) {
      setError("El rol es obligatorio.");

      return;
    }

    try {
      setSaving(true);
      setError(null);
      setSuccess(null);

      const updatedUser = await updateUserAPI(selectedUser.id, {
        username: username.trim(),

        role: role.trim(),

        email: email.trim(),

        status,
      });

      scrollModalToTop();

      setUsers((currentUsers) =>
        currentUsers.map((user) =>
          user.id === updatedUser.id ? updatedUser : user,
        ),
      );

      setSelectedUser(updatedUser);

      setUsername(updatedUser.username);

      setRole(updatedUser.role);

      setEmail(updatedUser.email);

      setStatus(updatedUser.status);

      saveSelectedUser(updatedUser);

      setSuccess("Los datos del usuario fueron actualizados correctamente.");

      window.setTimeout(() => {
        setSuccess(null);
      }, 3500);
    } catch (error) {
      console.error("Error actualizando usuario:", error);

      setError(
        getAxiosErrorMessage(error) || "No se pudo actualizar el usuario.",
      );
    } finally {
      setSaving(false);
    }
  };

    
                                                              
                  
                                                              
     

  const handleSendCode = async () => {
    if (!email.trim()) {
      setError("El usuario debe tener un email válido.");

      return;
    }

    try {
      setSecurityStep("sending");

      setError(null);
      setSuccess(null);

      setCode("");
      setPassword("");
      setShowPassword(false);

      await ForgotPassword(email.trim());

      setSecurityStep("code-sent");

      setSuccess("Código enviado. Revisá el email asociado a esta cuenta.");

      window.setTimeout(() => {
        codeInputRefs.current[0]?.focus();
      }, 100);
    } catch (error) {
      console.error("Error enviando código:", error);

      setSecurityStep("idle");

      setError(
        getAxiosErrorMessage(error) ||
          "No se pudo enviar el código de verificación.",
      );
    }
  };

    
                                                              
                     
                                                              
     

  const handleVerifyCode = async () => {
    if (!email.trim()) {
      setError("El email del usuario es obligatorio.");

      return;
    }

    if (!/^\d{6}$/.test(code)) {
      setError("Ingresá el código completo de 6 dígitos.");

      return;
    }

    try {
      setSecurityStep("verifying");

      setError(null);
      setSuccess(null);

      await VerifyCode(email.trim(), code);

      setSecurityStep("verified");

      setSuccess(
        "Código verificado correctamente. Ya podés establecer una nueva contraseña.",
      );
    } catch (error) {
      console.error("Error verificando código:", error);

      setSecurityStep("code-sent");

      setError(
        getAxiosErrorMessage(error) || "El código no es válido o ya expiró.",
      );
    }
  };

    
                                                              
                     
                                                              
     

  const handleCodeChange = (index: number, value: string) => {
    const digits = value.replace(/\D/g, "");

    if (!digits) {
      const codeArray = code.padEnd(6, " ").split("");

      codeArray[index] = " ";

      setCode(codeArray.join("").replace(/\s/g, ""));

      return;
    }

    const digit = digits[digits.length - 1];

    const codeArray = code.padEnd(6, " ").split("");

    codeArray[index] = digit;

    const newCode = codeArray.join("").replace(/\s/g, "");

    setCode(newCode);

    setError(null);

    if (index < 5) {
      codeInputRefs.current[index + 1]?.focus();
    }
  };

  const handleCodeKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !code[index] && index > 0) {
      codeInputRefs.current[index - 1]?.focus();
    }
  };

    
                                                              
                       
                                                              
     

  const handleChangePassword = async () => {
    if (securityStep !== "verified") {
      setError("Primero verificá el código de seguridad.");

      return;
    }

    if (!/^\d{6}$/.test(code)) {
      setSecurityStep("idle");

      setPassword("");

      setError(
        "El código de verificación ya no está disponible. Solicitá un nuevo código.",
      );

      return;
    }

    if (password.length < 6) {
      setError("La nueva contraseña debe tener al menos 6 caracteres.");

      return;
    }

    try {
      setSecurityStep("changing");

      setError(null);
      setSuccess(null);

      await ResetPassword(email.trim(), code, password);

      scrollModalToTop();

      setPassword("");
      setCode("");

      setSecurityStep("idle");

      setSuccess("La contraseña fue actualizada correctamente.");
    } catch (error) {
      console.error("Error cambiando contraseña:", error);

      if (/^\d{6}$/.test(code)) {
        setSecurityStep("verified");
      } else {
        setSecurityStep("idle");

        setCode("");
        setPassword("");
      }

      setError(
        getAxiosErrorMessage(error) || "No se pudo cambiar la contraseña.",
      );
    }
  };

    
                                                              
                     
                                                              
     

  const isSending = securityStep === "sending";

  const isVerifying = securityStep === "verifying";

  const isChanging = securityStep === "changing";

  const codeSent = securityStep === "code-sent" || securityStep === "verifying";

  const codeVerified =
    securityStep === "verified" || securityStep === "changing";

    
                                                              
           
                                                              
     

  if (forceCredentialUpdate) {
    return <InitialAdminCredentials />;
  }

  return (
    <ManageUserPage>

          {loading ? (
            <ProcessingOverlay title="Cargando usuarios" message="Estamos obteniendo los usuarios del sistema." />
          ) : (
            <>
              {error && <ErrorMessage>{error}</ErrorMessage>}

              {success && (
                <SuccessMessage>
                  <CheckCircleIcon />

                  <span>{success}</span>
                </SuccessMessage>
              )}

              <MainLayout>
                <UsersPanel $mobileVisible={!selectedUser && !isCreatingUser}>
                  <UsersPanelHeader>
                    <div>
                      <UsersPanelTitle>Usuarios del sistema</UsersPanelTitle>

                      <UsersPanelSubtitle>
                        Gestioná las cuentas, roles y estados de acceso.
                      </UsersPanelSubtitle>
                    </div>

                    <UsersPanelActions>
                      <CreateUserButton
                        type="button"
                        onClick={handleCreateUser}
                        aria-label="Crear usuario"
                        title="Crear usuario"
                      >
                        <UserPlusIcon />
                        <span>Crear usuario</span>
                      </CreateUserButton>
                    </UsersPanelActions>
                  </UsersPanelHeader>

                  <Filters>
                    <FilterButton
                      type="button"
                      $active={statusFilter === "all"}
                      onClick={() => setStatusFilter("all")}
                    >
                      Todos
                      <span>{users.length}</span>
                    </FilterButton>

                    <FilterButton
                      type="button"
                      $active={statusFilter === "active"}
                      onClick={() => setStatusFilter("active")}
                    >
                      Activos
                      <span>{users.filter((user) => user.status).length}</span>
                    </FilterButton>

                    <FilterButton
                      type="button"
                      $active={statusFilter === "inactive"}
                      onClick={() => setStatusFilter("inactive")}
                    >
                      Inactivos
                      <span>{users.filter((user) => !user.status).length}</span>
                    </FilterButton>
                  </Filters>

                  <UsersList>
                    {filteredUsers.length === 0 ? (
                      <EmptyState>No hay usuarios para mostrar.</EmptyState>
                    ) : (
                      filteredUsers.map((user) => (
                        <UserRow
                          key={user.id}
                          $selected={selectedUser?.id === user.id}
                          type="button"
                          onClick={() => void handleSelectUser(user)}
                        >
                          <UserAvatar $active={user.status}>
                            {user.status ? <UserIcon /> : <UserMinusIcon />}
                          </UserAvatar>

                          <UserMain>
                            <UserName>{user.username}</UserName>

                            <UserEmail>{user.email}</UserEmail>

                            <UserMeta>
                              <UserRole>
                                {user.role === "admin"
                                  ? "Administrador"
                                  : "Empleado"}
                              </UserRole>

                              <UserStatus $active={user.status}>
                                {user.status ? "Activo" : "Inactivo"}
                              </UserStatus>
                            </UserMeta>
                          </UserMain>

                          {selectedUser?.id === user.id ? (
                            <SelectedIndicator>
                              <CheckIcon />
                            </SelectedIndicator>
                          ) : (
                            <CaretRightIcon />
                          )}
                        </UserRow>
                      ))
                    )}
                  </UsersList>
                </UsersPanel>

                {isCreatingUser ? (
                    
                                                                      
                                  
                                                                      
                     

                  <EditorPanel
                    ref={editorPanelRef}
                    $mobileVisible={isCreatingUser}
                    data-user-editor={isCreatingUser ? "create" : undefined}
                  >
                    <EditorPanelHeading>
                      <div>
                        <EditorPanelTitle>Nuevo usuario</EditorPanelTitle>
                        <EditorPanelSubtitle>Creá una nueva cuenta del sistema.</EditorPanelSubtitle>
                      </div>
                      <span>Nuevo</span>
                    </EditorPanelHeading>
                    <EditorHeader>
                      <EditorUser>
                        <EditorAvatar $active>
                          <UserPlusIcon />
                        </EditorAvatar>

                        <EditorUserInfo>
                          <EditorUserName>Nuevo usuario</EditorUserName>

                          <EditorUserRole>
                            Crear una nueva cuenta
                          </EditorUserRole>
                        </EditorUserInfo>
                      </EditorUser>
                    </EditorHeader>
                    <ContainerSectionInfo>
                      <Section>
                        <SectionHeader>
                          <SectionIcon>
                            <UserIcon />
                          </SectionIcon>

                          <div>
                            <SectionTitle>Crear usuario</SectionTitle>

                            <SectionDescription>
                              Completá los datos para crear una nueva cuenta del
                              sistema.
                            </SectionDescription>
                          </div>
                        </SectionHeader>

                        <UserForm
                          onSuccess={handleUserCreated}
                          onCancel={handleCancelEdit}
                        />
                      </Section>
                    </ContainerSectionInfo>

                    <EditorFooter>
                      <CancelButton type="button" onClick={handleCancelEdit}>
                        {isMobile ? <CaretLeftIcon /> : ""}

                        {isMobile ? "Volver" : "Cancelar"}
                      </CancelButton>

                      <SaveButton type="submit" form="create-user-form">
                        <CheckCircleIcon />
                        Crear usuario
                      </SaveButton>
                    </EditorFooter>
                  </EditorPanel>
                ) : selectedUser ? (
                    
                                                                      
                                   
                                                                      
                     

                  <EditorPanel
                    ref={editorPanelRef}
                    $mobileVisible={Boolean(selectedUser)}
                    data-user-editor="edit"
                  >
                    <EditorPanelHeading>
                      <div>
                        <EditorPanelTitle>Editar usuario</EditorPanelTitle>
                        <EditorPanelSubtitle>Modificá la información y seguridad del usuario seleccionado.</EditorPanelSubtitle>
                      </div>
                      <span data-active={status}>{status ? "Activo" : "Inactivo"}</span>
                    </EditorPanelHeading>
                    <EditorHeader>
                      <EditorUser>
                        <EditorAvatar $active={status}>
                          {status ? <UserGearIcon /> : <UserMinusIcon />}
                        </EditorAvatar>

                        <EditorUserInfo>
                          <EditorUserName>{username}</EditorUserName>

                          <EditorUserRole>
                            {role === "admin" ? "Administrador" : "Empleado"}
                          </EditorUserRole>
                        </EditorUserInfo>
                      </EditorUser>
                    </EditorHeader>

                    <ContainerSectionInfo>
                      <Section>
                        <SectionHeader>
                          <SectionIcon>
                            <UserIcon />
                          </SectionIcon>

                          <div>
                            <SectionTitle>Información general</SectionTitle>

                            <SectionDescription>
                              Datos principales de la cuenta.
                            </SectionDescription>
                          </div>
                        </SectionHeader>

                        <FormGrid>
                          <FormGroup>
                            <Label>Nombre</Label>

                            <Input
                              value={username}
                              onChange={(event) =>
                                setUsername(event.target.value)
                              }
                              placeholder="Username"
                            />
                          </FormGroup>

                          <FormGroup>
                            <Label>Email</Label>

                            <Input
                              type="email"
                              value={email}
                              onChange={(event) => setEmail(event.target.value)}
                              placeholder="Email"
                            />
                          </FormGroup>

                          <FormGroup>
                            <Label>Rol</Label>

                            <Select
                              value={role}
                              onChange={(event) => setRole(event.target.value)}
                            >
                              <option value="admin">Administrador</option>

                              <option value="employee">Empleado</option>
                            </Select>
                          </FormGroup>
                        </FormGrid>
                      </Section>

                      <Section>
                        <SectionHeader>
                          <SectionIcon $security>
                            <ShieldCheckIcon />
                          </SectionIcon>

                          <div>
                            <SectionTitle>Seguridad</SectionTitle>

                            <SectionDescription>
                              Cambiá la contraseña mediante una verificación por
                              email.
                            </SectionDescription>
                          </div>
                        </SectionHeader>

                        <SecurityCard>
                          <SecurityHeader>
                            <SecurityIcon>
                              <LockIcon />
                            </SecurityIcon>

                            <SecurityText>
                              <SecurityTitle>
                                Verificación de identidad
                              </SecurityTitle>

                              <SecurityDescription>
                                Enviaremos un código de 6 dígitos a
                                <strong> {email}</strong>
                              </SecurityDescription>
                            </SecurityText>
                          </SecurityHeader>

                          {loadingResetStatus ? (
                            <LoadingState>
                              Consultando estado de recuperación...
                            </LoadingState>
                          ) : (
                            <>
                              <SecuritySteps>
                                <SecurityStep
                                  $active={!codeSent && !codeVerified}
                                  $completed={codeSent || codeVerified}
                                >
                                  <SecurityStepNumber>
                                    {codeSent || codeVerified ? (
                                      <CheckIcon />
                                    ) : (
                                      "1"
                                    )}
                                  </SecurityStepNumber>

                                  <SecurityStepText>Solicitar</SecurityStepText>
                                </SecurityStep>

                                <SecurityStep
                                  $active={codeSent && !codeVerified}
                                  $completed={codeVerified}
                                >
                                  <SecurityStepNumber>
                                    {codeVerified ? <CheckIcon /> : "2"}
                                  </SecurityStepNumber>

                                  <SecurityStepText>Verificar</SecurityStepText>
                                </SecurityStep>

                                <SecurityStep
                                  $active={codeVerified}
                                  $completed={false}
                                >
                                  <SecurityStepNumber>3</SecurityStepNumber>

                                  <SecurityStepText>
                                    Contraseña
                                  </SecurityStepText>
                                </SecurityStep>
                              </SecuritySteps>

                              {!codeSent && !codeVerified && (
                                <SendCodeButton
                                  type="button"
                                  onClick={() => void handleSendCode()}
                                  disabled={isSending}
                                >
                                  <PaperPlaneTiltIcon />

                                  <span>
                                    {isSending
                                      ? "Enviando código..."
                                      : "Enviar código de verificación"}
                                  </span>

                                  {!isSending && <CaretRightIcon />}
                                </SendCodeButton>
                              )}

                              {codeSent && !codeVerified && (
                                <CodeArea>
                                  <CodeHeader>
                                    <div>
                                      <strong>Código de verificación</strong>

                                      <span>
                                        Ingresá el código recibido por email.
                                      </span>
                                    </div>

                                    <CodeStatus>
                                      <EnvelopeIcon />
                                      Enviado
                                    </CodeStatus>
                                  </CodeHeader>

                                  <CodeInputs>
                                    {Array.from(
                                      {
                                        length: 6,
                                      },
                                      (_, index) => (
                                        <CodeInput
                                          key={index}
                                          ref={(element) => {
                                            codeInputRefs.current[index] =
                                              element;
                                          }}
                                          value={code[index] || ""}
                                          maxLength={1}
                                          inputMode="numeric"
                                          autoComplete="one-time-code"
                                          onChange={(event) =>
                                            handleCodeChange(
                                              index,
                                              event.target.value,
                                            )
                                          }
                                          onKeyDown={(event) =>
                                            handleCodeKeyDown(index, event)
                                          }
                                        />
                                      ),
                                    )}
                                  </CodeInputs>

                                  <VerifyCodeButton
                                    type="button"
                                    onClick={() => void handleVerifyCode()}
                                    disabled={isVerifying || code.length !== 6}
                                  >
                                    <CheckCircleIcon />

                                    {isVerifying
                                      ? "Verificando..."
                                      : "Verificar código"}
                                  </VerifyCodeButton>

                                  <ResendButton
                                    type="button"
                                    onClick={() => void handleSendCode()}
                                    disabled={isSending}
                                  >
                                    <PaperPlaneTiltIcon />
                                    Reenviar código
                                  </ResendButton>
                                </CodeArea>
                              )}

                              {codeVerified && (
                                <>
                                  <SecuritySuccess>
                                    <CheckCircleIcon />

                                    <div>
                                      <strong>Identidad verificada</strong>

                                      <span>
                                        El código fue validado correctamente.
                                      </span>
                                    </div>
                                  </SecuritySuccess>

                                  <PasswordArea>
                                    <FormGroup>
                                      <Label>Nueva contraseña</Label>
                                      <div>
                                        <PasswordInput
                                          type={
                                            showPassword ? "text" : "password"
                                          }
                                          value={password}
                                          onChange={(event) =>
                                            setPassword(event.target.value)
                                          }
                                          placeholder="Ingresá la nueva contraseña"
                                        />

                                        {showPassword ? (
                                          <EyeIcon
                                            onClick={() =>
                                              setShowPassword(false)
                                            }
                                          />
                                        ) : (
                                          <EyeSlashIcon
                                            onClick={() =>
                                              setShowPassword(true)
                                            }
                                          />
                                        )}
                                      </div>
                                    </FormGroup>

                                    <PasswordState>
                                      <PasswordStateIcon>
                                        <LockIcon />
                                      </PasswordStateIcon>

                                      <PasswordStateText>
                                        <strong>Contraseña nueva</strong>

                                        <span>
                                          Debe tener al menos 6 caracteres.
                                        </span>
                                      </PasswordStateText>
                                    </PasswordState>

                                    <VerifyCodeButton
                                      type="button"
                                      onClick={() =>
                                        void handleChangePassword()
                                      }
                                      disabled={
                                        isChanging || password.length < 6
                                      }
                                    >
                                      <CheckCircleIcon />

                                      {isChanging
                                        ? "Actualizando..."
                                        : "Cambiar contraseña"}
                                    </VerifyCodeButton>
                                  </PasswordArea>
                                </>
                              )}
                            </>
                          )}
                        </SecurityCard>
                      </Section>

                      <Section>
                        <SectionHeader>
                          <SectionIcon>
                            {status ? <CheckCircleIcon /> : <UserMinusIcon />}
                          </SectionIcon>

                          <div>
                            <SectionTitle>Estado de cuenta</SectionTitle>

                            <SectionDescription>
                              Controlá el acceso de este usuario al sistema.
                            </SectionDescription>
                          </div>
                        </SectionHeader>

                        <StatusCard
                          type="button"
                          $active={status}
                          onClick={() => setStatus((current) => !current)}
                        >
                          <StatusIcon $active={status}>
                            {status ? <CheckCircleIcon /> : <UserMinusIcon />}
                          </StatusIcon>

                          <StatusContent>
                            <StatusTitle>
                              {status ? "Usuario activo" : "Usuario inactivo"}
                            </StatusTitle>

                            <StatusDescription>
                              {status
                                ? "Puede iniciar sesión y utilizar el sistema."
                                : "No puede iniciar sesión en el sistema."}
                            </StatusDescription>
                          </StatusContent>

                          <StatusArrow>
                            <CaretRightIcon />
                          </StatusArrow>
                        </StatusCard>
                      </Section>
                    </ContainerSectionInfo>

                    <EditorFooter>
                      <CancelButton
                        type="button"
                        onClick={handleCancelEdit}
                        disabled={saving}
                      >
                        {isMobile ? <CaretLeftIcon /> : ""}

                        {isMobile ? "Volver" : "Cancelar"}
                      </CancelButton>

                      <SaveButton
                        type="button"
                        onClick={() => void handleSave()}
                        disabled={saving}
                      >
                        <CheckCircleIcon />

                        {saving ? "Guardando..." : "Guardar cambios"}
                      </SaveButton>
                    </EditorFooter>
                  </EditorPanel>
                ) : (
                    
                                                                      
                                             
                                                                      
                     

                  <EditorPanel
                    ref={editorPanelRef}
                    $empty
                    $mobileVisible={false}
                  >
                    <EmptyState>
                      <div>
                        <UserGearIcon />
                      </div>

                      <strong>Seleccioná un usuario</strong>

                      <span>
                        Elegí una cuenta de la lista para comenzar a editar sus
                        datos.
                      </span>

                      <button type="button" onClick={handleCreateUser}>
                        <PlusIcon />
                        Crear nuevo usuario
                      </button>
                    </EmptyState>
                  </EditorPanel>
                )}
              </MainLayout>
            </>
          )}
    </ManageUserPage>
  );
};

export default ManageUser;
