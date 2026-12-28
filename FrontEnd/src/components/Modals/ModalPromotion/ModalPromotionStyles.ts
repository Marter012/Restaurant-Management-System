import styled from "styled-components";

                                                            
                                
                                                            

export const PromotionOptions = styled.div`
  display:flex; flex-direction:column; gap:16px; width:100%; min-width:0; box-sizing:border-box; color:var(--color-text);
  .promotion-hero { position:relative; display:flex; align-items:center; min-height:220px; overflow:hidden; isolation:isolate; border-radius:16px; background:var(--color-primary); }
  .promotion-hero-image,.promotion-hero-shade { position:absolute; inset:0; width:100%; height:100%; }
  .promotion-hero-image { z-index:-2; object-fit:cover; }
  .promotion-hero-shade { z-index:-1; background:linear-gradient(90deg, rgb(12 48 36 / .97) 0%, rgb(12 48 36 / .88) 35%, rgb(12 48 36 / .18) 100%); }
  .promotion-hero-content { display:flex; flex-direction:column; align-items:flex-start; gap:10px; width:min(68%,650px); padding:22px 26px; color:var(--color-white); }
  .promotion-kind { display:inline-flex; align-items:center; gap:8px; padding:8px 13px; border-radius:999px; background:var(--color-surface); color:var(--color-primary); font-size:.8rem; font-weight:800; }
  .promotion-kind svg { width:17px; height:17px; color:#43865b; stroke-width:1.8; }
  .promotion-hero h2 { margin:0; color:var(--color-white); font-size:clamp(1.5rem,2.4vw,2.15rem); font-weight:850; line-height:1.12; overflow-wrap:anywhere; }
  .promotion-hero p { margin:0; color:rgb(255 255 255 / .88); font-size:.88rem; }
  .promotion-hero-statuses { display:flex; flex-wrap:wrap; align-items:center; gap:9px; margin-top:4px; }
  .promotion-detail-status,.promotion-availability { display:inline-flex; align-items:center; gap:8px; width:fit-content; max-width:100%; padding:8px 12px; border-radius:999px; background:var(--color-surface); color:var(--color-text); font-size:.78rem; font-weight:750; }
  .promotion-detail-status.is-active { color:var(--color-success); }
  .promotion-detail-status.is-inactive { color:var(--color-danger); }
  .promotion-availability { color:var(--color-text-secondary); }
  .promotion-detail-status svg,.promotion-availability svg{width:17px;height:17px;flex:0 0 auto;stroke-width:1.8}.promotion-detail-status.is-active svg{color:#269653}.promotion-detail-status.is-inactive svg{color:#d94b58}.promotion-availability svg{color:#6e9b72}
  .promotion-description-row { display:grid; grid-template-columns:34px 135px minmax(0,1fr); align-items:center; gap:12px; min-width:0; padding:12px 15px; border:1px solid var(--color-border); border-radius:12px; background:var(--color-surface-muted); }
  .promotion-description-icon { display:grid; place-items:center; width:34px; height:34px; border:1px solid #dce9d9; border-radius:11px; background:linear-gradient(145deg,#f5f9f1,#e5efe2); color:#285b42; box-shadow:0 2px 6px rgb(30 75 48 / .07); }
  .promotion-description-icon svg{width:19px;height:19px;stroke-width:1.8}
  .promotion-description-row>strong { padding-right:13px; border-right:1px solid var(--color-accent); color:var(--color-primary); font-size:.9rem; }
  .promotion-description-value { min-width:0; color:var(--color-text); font-size:.9rem; line-height:1.45; overflow-wrap:anywhere; }
  @media(max-width:700px) { .promotion-hero { min-height:210px; } .promotion-hero-content { width:100%; padding:18px; } .promotion-hero-shade { background:linear-gradient(90deg,rgb(12 48 36 / .96),rgb(12 48 36 / .62)); } }
  @media(max-width:480px) { gap:13px; .promotion-hero { min-height:230px; } .promotion-hero h2 { font-size:1.45rem; } .promotion-description-row { grid-template-columns:30px minmax(0,1fr); gap:8px 10px; padding:11px; } .promotion-description-row>strong { border:0; padding:0; } .promotion-description-value { grid-column:1/-1; } }
`;


/** Grid y tarjeta de métricas compartidas por Opciones, Crear y Editar. */
export const PromotionMetrics = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
  width: 100%;
  min-width: 0;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 10px;
  }
`;

export const PromotionMetric = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
  min-height: 92px;
  box-sizing: border-box;
  overflow: hidden;
  isolation: isolate;
  padding: 14px 16px;
  border: 1px solid color-mix(in srgb, var(--color-accent) 48%, var(--color-border));
  border-radius: 19px;
  background: linear-gradient(125deg, #f8fbf1 0%, #eef6e7 55%, #e0f0d9 100%);
  box-shadow: 0 5px 14px rgb(25 67 43 / 7%);
  transition: transform .2s ease, box-shadow .2s ease;

  &::before,
  &::after {
    position: absolute;
    z-index: -1;
    right: -8%;
    bottom: -62%;
    width: 58%;
    height: 128%;
    border-radius: 50% 0 0 0;
    content: "";
    pointer-events: none;
  }

  &::before {
    background: linear-gradient(135deg, rgb(190 226 164 / 0%) 0%, rgb(177 221 153 / 62%) 100%);
    transform: rotate(-13deg);
  }

  &::after {
    right: 9%;
    bottom: -73%;
    width: 48%;
    background: rgb(255 255 255 / 28%);
    transform: rotate(-13deg);
  }

  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 17px rgb(25 67 43 / 10%);
  }

  .metric-icon {
    position: relative;
    z-index: 1;
    display: grid;
    place-items: center;
    flex: 0 0 52px;
    width: 52px;
    height: 52px;
    border: 1px solid rgb(255 255 255 / 14%);
    border-radius: 15px;
    background: linear-gradient(145deg, #1b5940 0%, #103d2e 58%, #0c3327 100%);
    color: #f7fff7;
    font-size: 1.55rem;
    box-shadow: 0 4px 10px rgb(13 53 40 / 18%), inset 0 1px 0 rgb(255 255 255 / 12%);
  }

  .metric-icon svg {
    width: 25px;
    height: 25px;
    stroke-width: 1.8;
  }

  > div,
  > span:not(.metric-icon) {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  small {
    color: #607566;
    font-size: .76rem;
    font-weight: 750;
    line-height: 1.2;
    letter-spacing: .005em;
  }

  strong,
  input {
    width: 100%;
    min-width: 0;
    margin: 0;
    padding: 0;
    border: 0;
    outline: 0;
    background: transparent !important;
    color: #123f2d;
    font: inherit;
    font-size: clamp(1.25rem, 1.65vw, 1.55rem);
    font-weight: 850;
    line-height: 1.15;
    letter-spacing: -.03em;
  }

  input:focus { box-shadow: 0 2px 0 var(--color-accent); }
  input::placeholder { color: #87998a; opacity: .8; }

  @media (max-width: 760px) {
    min-height: 82px;
    padding: 12px 14px;
    border-radius: 16px;
    gap: 12px;

    .metric-icon {
      flex-basis: 46px;
      width: 46px;
      height: 46px;
      border-radius: 13px;
      font-size: 1.35rem;
    }

    .metric-icon svg { width: 23px; height: 23px; }
    strong, input { font-size: 1.25rem; }
  }
`;

export const PromotionInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;

  h3 {
    margin: 0 0 5px;
    color: var(--color-primary);
    font-size: 20px;
    font-weight: 700;
  }

  p {
    margin: 0;
    color: var(--color-primary);
    font-size: 14px;
    line-height: 1.5;
  }

  > div {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    padding: 10px 12px;
    background: var(--color-surface-muted);
    border-radius: 7px;

    span {
      color: var(--color-primary);
      font-size: 13px;
    }

    strong {
      color: var(--color-primary);
      font-size: 14px;
      text-align: right;
    }
  }

  > strong {
    color: var(--color-primary);
    font-size: 15px;
  }

  @media (max-width: 500px) {
    gap: 8px;

    h3 {
      font-size: 18px;
    }

    p {
      font-size: 13px;
    }

    > div {
      padding: 9px 10px;

      span,
      strong {
        font-size: 12px;
      }
    }
  }
`;

                                                            
                      
                                                            

export const PromotionItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  width: 100%;
  min-width: 0;

  .promotion-products-title {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .promotion-products-title-icon {
    display: grid;
    place-items: center;
    flex: 0 0 34px;
    width: 34px;
    height: 34px;
    border-radius: 9px;
    background: var(--color-surface-muted);
    color: var(--color-accent);
    font-size: 1.3rem;
    font-weight: 800;
  }

  .promotion-products-title-icon svg{width:20px;height:20px;stroke-width:1.8}

  h3 {
    margin: 0;
    color: var(--color-primary);
    font-size: 1.12rem;
    font-weight: 850;
  }

  .promotion-groups-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    min-width: 0;
  }

  @media (max-width: 600px) {
    gap: 11px;

    h3 {
      font-size: 1rem;
    }
  }
`;

                                                            
                     
                                                            

export const PromotionItem = styled.div`
  display: grid;
  grid-template-columns: minmax(210px, 0.38fr) minmax(0, 1fr);
  align-items: center;
  gap: 16px;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 15px;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-surface);
  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-text) 4%, color-mix(in srgb, var(--color-surface) 0%, var(--color-surface) 0%));

  .promotion-group-meta {
    display: flex;
    align-items: center;
    gap: 13px;
    min-width: 0;
    padding-right: 15px;
    border-right: 1px solid var(--color-border);
  }

  .promotion-group-icon {
    display: grid;
    place-items: center;
    flex: 0 0 52px;
    width: 52px;
    height: 52px;
    border-radius: 13px;
    background: var(--color-surface-muted);
    font-size: 1.55rem;
    border:1px solid #dce9d9;
    background:linear-gradient(145deg,#f4f8ef,#e4eee0);
    color:#326c4b;
    box-shadow:0 3px 8px rgb(30 75 48 / .08);
  }

  .promotion-group-icon svg{width:25px;height:25px;stroke-width:1.8}

  .promotion-group-label {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 7px;
    min-width: 0;
  }

  .promotion-group-label strong {
    color: var(--color-primary);
    font-size: 0.92rem;
    font-weight: 850;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }

                                                          
  .promotion-group-label span {
    display: inline-flex;
    align-items: center;
    width: fit-content;
    max-width: 100%;
    box-sizing: border-box;
    padding: 6px 10px;
    border: 1px solid var(--color-border);
    border-radius: 999px;
    background: var(--color-surface-muted);
    color: var(--color-primary);
    font-size: 0.76rem;
    font-weight: 750;
    line-height: 1.25;
    overflow-wrap: anywhere;
  }

                                                                         
  .promotion-detail-products {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 9px;
    width: 100%;
    min-width: 0;
  }

  .promotion-product-chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 1 auto;
    width: fit-content;
    max-width: 100%;
    min-width: 0;
    min-height: 36px;
    box-sizing: border-box;
    margin: 0;
    padding: 8px 12px;
    border: 1px solid var(--color-border);
    border-radius: 999px;
    background: var(--color-white);
    color: var(--color-text);
    font-size: 0.8rem;
    font-weight: 650;
    line-height: 1.3;
    text-align: center;
    overflow-wrap: anywhere;
    word-break: normal;
    box-shadow: 0 2px 5px color-mix(in srgb, var(--color-text) 5%, rgb(from var(--color-surface) r g b / 0));
  }

  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
    padding: 13px;

    .promotion-group-meta {
      padding: 0 0 12px;
      border-right: 0;
      border-bottom: 1px solid var(--color-border);
    }

    .promotion-group-icon {
      flex-basis: 46px;
      width: 46px;
      height: 46px;
      font-size: 1.4rem;
    }

    .promotion-detail-products {
      gap: 8px;
    }

    .promotion-product-chip {
      min-height: 35px;
      padding: 7px 11px;
      font-size: 0.78rem;
    }
  }

  @media (max-width: 380px) {
    padding: 11px;

    .promotion-group-meta {
      gap: 10px;
    }

    .promotion-group-label strong {
      font-size: 0.86rem;
    }

    .promotion-group-label span {
      font-size: 0.72rem;
    }

    .promotion-product-chip {
      padding: 7px 9px;
      font-size: 0.74rem;
    }
  }
`;
