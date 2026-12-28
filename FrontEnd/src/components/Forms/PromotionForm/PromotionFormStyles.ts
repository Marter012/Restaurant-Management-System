import styled from "styled-components";

export const FormContainer = styled.div`
  width: 100%;
  min-width: 0;
  color: var(--color-text);

  
  input{
    background-color: var(--color-surface) !important;
  }
`;

export const PromotionEditorLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(260px, 0.72fr) minmax(0, 1.28fr);
  gap: 24px;
  align-items: start;

  @media (max-width: 850px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

export const PromotionMainColumn = styled.section`
  display: flex;
  flex-direction: column;
  gap: 15px;
  min-width: 0;
  padding-right: 22px;
  border-right: 1px solid var(--color-border);

  @media (max-width: 850px) {
    padding: 0 0 20px;
    border-right: 0;
    border-bottom: 1px solid var(--color-border);
  }
`;

export const PromotionCompositionColumn = styled.section`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;

  .composition-heading {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 1px;
  }

  .composition-heading span {
    color: var(--color-text-secondary);
    font-size: 0.76rem;
  }
`;

export const SectionTitle = styled.h3`
  margin: 0;
  color: var(--color-primary);
  font-size: 1rem;
  font-weight: 800;
  letter-spacing: -0.02em;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
  width: 100%;
  min-width: 0;

  label {
    color: var(--color-text);
    font-size: 0.78rem;
    font-weight: 750;
  }

  input,
  select {
    width: 100%;
    min-width: 0;
    min-height: 42px;
    box-sizing: border-box;
    padding: 10px 12px;
    border: 1px solid var(--color-border);
    border-radius: 9px;
    outline: none;
    background: var(--color-surface);
    color: var(--color-text);
    font: inherit;
    font-size: 0.84rem;
    transition: border-color 0.2s, box-shadow 0.2s;

    &:focus {
      border-color: var(--color-accent);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-primary) 8%, rgb(from var(--color-surface) r g b / 0));
    }

    &::placeholder {
      color: var(--color-text-secondary);
      opacity: 0.7;
    }
  }
`;

export const ErrorText = styled.span`
  color: var(--color-danger);
  font-size: 0.74rem;
  font-weight: 650;
`;

export const PromotionImagePanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
  border: 1px solid var(--color-border);
  border-radius: 13px;
  background: var(--color-surface);

  input[type="file"] {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    opacity: 0;
    pointer-events: none;
  }

  small {
    color: var(--color-text-secondary);
    font-size: 0.7rem;
    text-align: center;
  }
`;

export const PromotionImagePreview = styled.img`
  display: block;
  width: 100%;
  height: 185px;
  object-fit: cover;
  border-radius: 9px;
  background: var(--color-surface-muted);
`;

export const PromotionImagePlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 185px;
  border: 1px dashed var(--color-accent);
  border-radius: 9px;
  background: var(--color-surface-muted);
  color: var(--color-primary);

  svg {
    font-size: 27px;
  }

  strong {
    font-size: 0.86rem;
  }

  span {
    color: var(--color-text-secondary);
    font-size: 0.74rem;
  }
`;

export const PromotionImageUpload = styled.label`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 39px;
  padding: 0 14px;
  border-radius: 8px;
  background: var(--color-primary);
  color: var(--color-white);
  font-size: 0.78rem;
  font-weight: 750;
  cursor: pointer;
  transition: opacity 0.2s, transform 0.2s;

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }
`;



export const PromotionSelectedFile = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 8px 10px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface);
  color: var(--color-text-secondary);
  font-size: 0.72rem;

  span {
    flex: 0 0 auto;
    font-weight: 700;
  }

  strong {
    display: block;
    min-width: 0;
    overflow: hidden;
    color: var(--color-text);
    font-size: 0.74rem;
    font-weight: 650;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (max-width: 480px) {
    align-items: flex-start;
    flex-direction: column;
    gap: 3px;
  }
`;

export const PromotionDescriptionPreview = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;

  label {
    color: var(--color-text);
    font-size: 0.78rem;
    font-weight: 750;
  }

  p {
    min-height: 58px;
    margin: 0;
    padding: 10px 12px;
    border: 1px solid var(--color-border);
    border-radius: 9px;
    background: var(--color-surface);
    color: var(--color-text-secondary);
    font-size: 0.78rem;
    line-height: 1.45;
  }
`;

export const PromotionStatusRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);

  > div {
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  strong {
    color: var(--color-text);
    font-size: 0.8rem;
  }

  span {
    color: var(--color-text-secondary);
    font-size: 0.7rem;
  }
`;

export const PromotionStatusSwitch = styled.button<{ $active: boolean }>`
  position: relative;
  align-self: center;
  margin: 0;
  transform: none;
  flex: 0 0 43px;
  width: 43px;
  height: 25px;
  padding: 0;
  border: 0;
  border-radius: 20px;
  background: ${({ $active }) =>
    $active ? "var(--color-primary)" : "var(--color-border)"};
  cursor: pointer;
  transition: background 0.2s;

  span {
    position: absolute;
    top: 3px;
    left: ${({ $active }) => ($active ? "21px" : "3px")};
    width: 19px;
    height: 19px;
    border-radius: 50%;
    background: var(--color-white);
    transition: left 0.2s;
  }
`;

export const ItemsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 13px;
  width: 100%;
`;

export const PromotionItem = styled.section`
  display: flex;
  flex-direction: column;
  gap: 13px;
  min-width: 0;
  padding: 15px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface);
  transition: border-color 0.2s, box-shadow 0.2s;

  &:hover {
    border-color: var(--color-accent);
    box-shadow: 0 3px 12px color-mix(in srgb, var(--color-text) 5%, rgb(from var(--color-surface) r g b / 0));
  }
`;

export const ItemHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 11px;
  border-bottom: 1px solid var(--color-border);

  > div {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  .group-index {
    color: var(--color-text-secondary);
    font-size: 0.65rem;
    font-weight: 800;
    letter-spacing: 0.09em;
  }

  > button:not(:last-child) {
    flex: 0 0 auto;
    width: auto;
    min-height: 36px;
    padding: 0 12px;
    white-space: nowrap;
    font-size: 0.72rem;
  }

  strong {
    overflow: hidden;
    color: var(--color-primary);
    font-size: 0.88rem;
    font-weight: 800;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const RemoveItemButton = styled.button`
  display: grid;
  place-items: center;
  flex: 0 0 34px;
  width: 34px;
  height: 34px;
  border: 1px solid var(--color-danger-soft);
  border-radius: 8px;
  background: var(--color-danger-soft);
  color: var(--color-danger);
  cursor: pointer;
  transition: transform 0.2s, opacity 0.2s;

  &:hover {
    transform: scale(1.05);
    opacity: 0.85;
  }
`;

export const GroupControlsRow = styled.div`
  display: grid;
  grid-template-columns: minmax(120px, auto) minmax(110px, auto) minmax(220px, 1fr);
  align-items: end;
  gap: 12px;
  min-width: 0;

  @media (max-width: 1050px) {
    grid-template-columns: minmax(110px, auto) minmax(100px, auto) minmax(180px, 1fr);
    gap: 9px;
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr 1fr;
    align-items: center;
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
    align-items: stretch;
  }
`;

export const GroupQuantityControl = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 116px;

  > label {
    color: var(--color-text);
    font-size: 0.72rem;
    font-weight: 750;
    white-space: nowrap;
  }

  .stepper {
    display: inline-grid;
    grid-template-columns: 30px 32px 30px;
    align-items: center;
    justify-items: center;
    gap: 3px;
    min-height: 39px;
    padding: 3px 5px;
    box-sizing: border-box;
    border-radius: 9px;
    background: var(--color-surface-muted);
    color: var(--color-primary);
  }

  strong {
    font-size: 0.9rem;
    font-weight: 850;
  }

  button {
    display: grid;
    place-items: center;
    width: 29px;
    height: 29px;
    padding: 0;
    border: 0;
    border-radius: 7px;
    background: var(--color-background);
    color: var(--color-primary);
    cursor: pointer;
    transition: opacity 0.15s, background 0.15s;

    &:hover:not(:disabled) {
      background: var(--color-accent);
      color: var(--color-white);
    }

    &:disabled {
      opacity: 0.35;
      cursor: not-allowed;
    }
  }
`;

export const GroupProductsHeading = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 3px;
  min-width: max-content;
  min-height: 39px;

  strong {
    color: var(--color-text);
    font-size: 0.75rem;
    font-weight: 750;
  }

  span {
    color: var(--color-text-secondary);
    font-size: 0.68rem;
    white-space: nowrap;
  }

  @media (max-width: 760px) {
    align-items: flex-end;
  }

  @media (max-width: 520px) {
    align-items: flex-start;
  }
`;

export const ProductToolbar = styled.div`
  display: grid;
  grid-template-columns: minmax(120px, 1fr) 165px;
  gap: 7px;
  min-width: 0;

  @media (max-width: 1050px) {
    grid-column: 1 / -1;
    grid-template-columns: minmax(0, 1fr) 165px;
  }

  @media (max-width: 760px) {
    grid-column: 1 / -1;
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  min-width: 0;
  min-height: 38px;
  box-sizing: border-box;
  padding: 9px 12px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  outline: none;
  background: var(--color-white);
  color: var(--color-text);
  font-size: 0.78rem;

  &:focus {
    border-color: var(--color-accent);
  }

  &::placeholder {
    color: var(--color-text-secondary);
  }
`;

export const CategorySelect = styled.select`
  width: 100%;
  min-width: 0;
  min-height: 38px;
  box-sizing: border-box;
  padding: 8px 10px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  outline: none;
  background: var(--color-white);
  color: var(--color-text);
  font-size: 0.78rem;
  cursor: pointer;

  &:focus {
    border-color: var(--color-accent);
  }
`;

export const ProductSelection = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  max-height: 230px;
  overflow-y: auto;
  padding: 2px;
  scrollbar-width: thin;
  scrollbar-color: var(--color-accent) rgb(from var(--color-surface) r g b / 0);

  &::-webkit-scrollbar {
    width: 5px;
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 10px;
    background: var(--color-accent);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const ProductOption = styled.button<{ $selected: boolean }>`
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  min-height: 45px;
  padding: 9px 10px;
  border: 1px solid
    ${({ $selected }) =>
      $selected ? "var(--color-accent)" : "var(--color-border)"};
  border-radius: 9px;
  background: ${({ $selected }) =>
    $selected ? "var(--color-surface-muted)" : "var(--color-white)"};
  color: var(--color-text);
  text-align: left;
  font-size: 0.76rem;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;

  &:hover {
    border-color: var(--color-accent);
    background: var(--color-surface-muted);
  }

  span:last-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

export const ProductCheck = styled.span<{ $selected: boolean }>`
  display: grid;
  place-items: center;
  flex: 0 0 20px;
  width: 20px;
  height: 20px;
  border: 1px solid
    ${({ $selected }) =>
      $selected ? "var(--color-primary)" : "var(--color-border)"};
  border-radius: 6px;
  background: ${({ $selected }) =>
    $selected ? "var(--color-primary)" : "var(--color-white)"};
  color: var(--color-white);
  font-size: 0.65rem;
`;

export const EmptyProductsMessage = styled.div`
  grid-column: 1 / -1;
  padding: 15px;
  border: 1px dashed var(--color-border);
  border-radius: 9px;
  color: var(--color-text-secondary);
  font-size: 0.78rem;
  text-align: center;
`;

export const AddItemButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  width: 100%;
  min-height: 43px;
  border: 1px dashed var(--color-accent);
  border-radius: 9px;
  background: var(--color-surface-muted);
  color: var(--color-primary);
  font-size: 0.8rem;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;

  &:hover {
    border-style: solid;
    background: var(--color-background);
  }
`;

/** Plantilla editable con la misma jerarquía visual de PromotionOptions. */
export const PromotionFormTemplate = styled.div`
  display:flex; flex-direction:column; gap:14px; width:100%; min-width:0; color:var(--color-text);
  .promotion-edit-hero{position:relative;display:flex;align-items:center;min-height:205px;overflow:hidden;isolation:isolate;border-radius:16px;background:var(--color-primary)}
  .promotion-edit-hero>img,.hero-shade{position:absolute;inset:0;width:100%;height:100%}
  .promotion-edit-hero>img{z-index:-2;object-fit:cover}
  .hero-shade{z-index:-1;background:linear-gradient(90deg,rgb(12 48 36 / .97) 0%,rgb(12 48 36 / .88) 42%,rgb(12 48 36 / .2) 100%)}
  .hero-content{display:flex;flex-direction:column;align-items:flex-start;gap:9px;width:min(72%,700px);padding:20px 24px;color:var(--color-white)}
  .hero-kind{display:inline-flex;align-items:center;gap:8px;padding:7px 13px;border:1px solid rgb(255 255 255 / .5);border-radius:999px;background:linear-gradient(135deg,#fff 0%,#edf5e9 100%);color:#164331;font-size:.78rem;font-weight:800;box-shadow:0 3px 10px rgb(0 0 0 / .08)}
  .hero-kind svg{width:17px;height:17px;color:#397b55;stroke-width:1.8}
  .hero-content>input{width:100%;max-width:650px;padding:0;border:0;outline:0;background:transparent!important;color:var(--color-white)!important;font-size:clamp(1.4rem,2.4vw,2rem);font-weight:850;line-height:1.15}
  .hero-content>input::placeholder{color:rgb(255 255 255 / .7)}
  .hero-content p{margin:0;color:rgb(255 255 255 / .9);font-size:.84rem}
  .hero-controls{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:3px}
  .status-pill,.upload-pill{display:inline-flex;align-items:center;gap:8px;min-height:36px;padding:7px 13px;border:1px solid rgb(255 255 255 / .58);border-radius:999px;background:linear-gradient(135deg,#fff 0%,#edf5e9 100%);color:#244c39;font-size:.76rem;font-weight:780;box-shadow:0 3px 10px rgb(0 0 0 / .08);cursor:pointer;transition:transform .18s ease,box-shadow .18s ease}
  .status-pill:hover,.upload-pill:hover{transform:translateY(-1px);box-shadow:0 5px 13px rgb(0 0 0 / .12)}
  .status-pill svg,.upload-pill svg{width:18px;height:18px;stroke-width:1.8}
  .status-pill.active{color:#269653}.status-pill.active svg{color:#269653}.status-pill.inactive{color:#d94b58}.status-pill.inactive svg{color:#d94b58}.upload-pill{color:#164331}.upload-pill svg{color:#43865b}
  .promotion-file-input{position:absolute!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important}
  .selected-file{color:var(--color-white);font-size:.68rem;opacity:.85}
  .promotion-edit-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
  .edit-metric{display:flex;align-items:center;gap:12px;min-width:0;padding:11px 14px;border:1px solid var(--color-border);border-radius:14px;background:var(--color-surface-muted)}
  .metric-icon{display:grid;place-items:center;flex:0 0 46px;width:46px;height:46px;border:1px solid rgb(255 255 255 / .18);border-radius:15px;background:linear-gradient(145deg,#236247 0%,#12432f 58%,#0d3528 100%);color:#f4fff6;box-shadow:0 5px 12px rgb(14 57 40 / .18),inset 0 1px 0 rgb(255 255 255 / .16)}
  .metric-icon svg{width:24px;height:24px;stroke-width:1.8}
  .edit-metric>span:last-child{display:flex;flex-direction:column;gap:3px;min-width:0}
  .edit-metric small{color:var(--color-text-secondary);font-size:.74rem;font-weight:700}
  .edit-metric strong{color:var(--color-primary);font-size:1.15rem;font-weight:850}
  .edit-metric input{width:100%;max-width:180px;padding:0;border:0;outline:0;background:transparent!important;color:var(--color-primary)!important;font-size:1.15rem;font-weight:850}
  .promotion-edit-description{display:grid;grid-template-columns:34px 135px minmax(0,1fr);align-items:center;gap:12px;padding:11px 14px;border:1px solid var(--color-border);border-radius:12px;background:var(--color-surface-muted)}
  .description-icon{display:grid;place-items:center;width:34px;height:34px;border:1px solid #dce9d9;border-radius:11px;background:linear-gradient(145deg,#f5f9f1,#e5efe2);color:#285b42;box-shadow:0 2px 6px rgb(30 75 48 / .07)}
  .description-icon svg{width:19px;height:19px;stroke-width:1.8}
  .promotion-edit-description>strong{padding-right:12px;border-right:1px solid var(--color-accent);color:var(--color-primary);font-size:.9rem}
  .description-copy{min-width:0;color:var(--color-text);font-size:.86rem;line-height:1.4;overflow-wrap:anywhere}
  .promotion-edit-products{display:flex;flex-direction:column;gap:12px;min-width:0}
  .products-section-heading{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
  .products-section-heading>span{display:grid;place-items:center;width:36px;height:36px;border:1px solid #dce9d9;border-radius:11px;background:linear-gradient(145deg,#f4f8ef,#e4eee0);color:#4c9a63;box-shadow:0 2px 7px rgb(30 75 48 / .07)}
  .products-section-heading>span svg{width:20px;height:20px;stroke-width:1.8}
  .products-section-heading h3{margin:0;color:var(--color-primary);font-size:1.08rem;font-weight:850}
  .products-section-heading small{margin-left:auto;color:var(--color-text-secondary);font-size:.76rem}
  .edit-groups-list{display:flex;flex-direction:column;gap:11px;min-width:0}
  .edit-group-card{padding:14px;border:1px solid var(--color-border);border-radius:14px;background:var(--color-surface)}
  .edit-group-header{display:flex;align-items:center;gap:12px;padding-bottom:11px;border-bottom:1px solid var(--color-border)}
  .edit-group-header>div{display:flex;flex-direction:column;gap:4px;min-width:110px}
  .edit-group-header small{color:var(--color-text-secondary);font-size:.68rem;font-weight:800;letter-spacing:.05em}
  .edit-group-header strong{color:var(--color-primary);font-size:.95rem}
  .select-all-button{display:inline-flex;align-items:center;gap:8px;margin-left:auto;padding:8px 12px;border:1px solid var(--color-border);border-radius:9px;background:var(--color-surface-muted);color:var(--color-primary);font-size:.76rem;font-weight:750;cursor:pointer}
  .select-all-button svg{width:17px;height:17px;color:#3e8759;stroke-width:1.9}.select-all-button:disabled{opacity:.5;cursor:not-allowed}
  .remove-group-button{display:grid;place-items:center;width:36px;height:36px;border:1px solid #f4d9dc;border-radius:11px;background:linear-gradient(145deg,#fff5f5,#fce9eb);color:#d64b59;cursor:pointer;transition:transform .18s ease,background .18s ease}.remove-group-button svg{width:19px;height:19px;stroke-width:1.8}.remove-group-button:hover{transform:translateY(-1px);background:#fbe0e3}
  .edit-group-toolbar{display:grid;grid-template-columns:auto minmax(90px,.55fr) minmax(140px,1fr) minmax(135px,.7fr);align-items:end;gap:12px;padding:12px 0}
  .quantity-control,.selected-count{display:flex;flex-direction:column;gap:5px}.quantity-control>small,.selected-count strong{color:var(--color-text);font-size:.76rem;font-weight:750}.quantity-control>div{display:flex;align-items:center;gap:8px;padding:4px;border-radius:10px;background:var(--color-surface-muted)}
  .quantity-control button{display:grid;place-items:center;width:32px;height:32px;border:1px solid #e1e9df;border-radius:10px;background:linear-gradient(145deg,#fff,#f0f5ed);color:#24563e;cursor:pointer;transition:background .18s ease,transform .18s ease}.quantity-control button svg{width:19px;height:19px;stroke-width:1.8}.quantity-control button:hover:not(:disabled){transform:translateY(-1px);background:#e4f0e2}.quantity-control button:disabled{opacity:.4}.quantity-control strong{text-align:center;min-width:18px;color:var(--color-primary)}
  .selected-count span{color:var(--color-text-secondary);font-size:.72rem}
  .product-search,.category-filter{width:100%;min-width:0;height:40px;padding:8px 11px;border:1px solid var(--color-border);border-radius:9px;background:var(--color-surface);color:var(--color-text);font:inherit;font-size:.8rem}
  .edit-product-selection{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;max-height:245px;overflow:auto;padding:2px 4px 2px 2px}
  .edit-product-option{display:flex;align-items:center;gap:10px;min-width:0;min-height:43px;padding:9px 11px;border:1px solid var(--color-border);border-radius:10px;background:var(--color-surface);color:var(--color-text);font-size:.8rem;text-align:left;cursor:pointer}
  .edit-product-option.selected{border-color:var(--color-accent);background:var(--color-surface-muted);color:var(--color-primary);font-weight:750}
  .product-checkbox{display:grid;place-items:center;flex:0 0 25px;width:25px;height:25px;border:1.5px solid #d9e3d8;border-radius:9px;background:linear-gradient(145deg,#fff,#f5f8f3);color:#fff;box-shadow:inset 0 1px 1px rgb(25 60 40 / .04);transition:background .18s ease,border-color .18s ease}.edit-product-option.selected .product-checkbox{border-color:#3e8b5c;background:linear-gradient(145deg,#4f9b68,#236044);box-shadow:0 2px 5px rgb(35 96 68 / .2)}.product-checkbox svg{width:16px;height:16px;stroke-width:2.4}
  .empty-products{grid-column:1/-1;margin:8px;color:var(--color-text-secondary);font-size:.82rem}
  .add-promotion-group{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:42px;padding:9px 14px;border:1px dashed var(--color-accent);border-radius:10px;background:var(--color-surface-muted);color:var(--color-primary);font-weight:750;cursor:pointer}.add-promotion-group svg{width:18px;height:18px;color:#43865b;stroke-width:1.9}
  @media(max-width:850px){.promotion-edit-metrics{grid-template-columns:1fr}.hero-content{width:100%}.edit-group-toolbar{grid-template-columns:repeat(2,minmax(0,1fr))}.products-section-heading small{width:100%;margin-left:44px}}
  @media(max-width:560px){.promotion-edit-hero{min-height:220px}.hero-content{padding:16px}.promotion-edit-description{grid-template-columns:30px minmax(0,1fr);gap:8px 10px}.promotion-edit-description>strong{border:0;padding:0}.description-copy{grid-column:1/-1}.edit-product-selection{grid-template-columns:1fr}.edit-group-header{flex-wrap:wrap}.select-all-button{margin-left:0}.edit-group-toolbar{grid-template-columns:1fr 1fr}.product-search,.category-filter{grid-column:1/-1}}
`;
