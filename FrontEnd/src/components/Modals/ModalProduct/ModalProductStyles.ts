import styled from "styled-components";

export const ProductOptionsContainer = styled.div`
  container-type: inline-size;
  width: 100%;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  color: var(--color-text);
  box-sizing: border-box;

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }
`;

export const ProductHero = styled.section`
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: flex-end;
  width: 100%;
  min-height: 215px;
  max-height: 290px;
  overflow: hidden;
  border-radius: 15px;
  background: var(--color-primary);

  @container (max-width: 560px) {
    min-height: 205px;
    max-height: 230px;
  }
`;

export const ProductHeroImage = styled.img`
  position: absolute;
  z-index: -2;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 48%;
`;

export const ProductHeroOverlay = styled.div`
  position: absolute;
  z-index: -1;
  inset: 0;
  background: linear-gradient(
    90deg,
    color-mix(in srgb, var(--color-primary) 96%, transparent) 0%,
    color-mix(in srgb, var(--color-primary) 83%, transparent) 34%,
    color-mix(in srgb, var(--color-primary) 35%, transparent) 68%,
    color-mix(in srgb, var(--color-primary) 8%, transparent) 100%
  );

  @container (max-width: 560px) {
    background: linear-gradient(
      0deg,
      color-mix(in srgb, var(--color-primary) 97%, transparent) 0%,
      color-mix(in srgb, var(--color-primary) 78%, transparent) 62%,
      color-mix(in srgb, var(--color-primary) 12%, transparent) 100%
    );
  }
`;

export const ProductHeroContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  width: min(590px, 100%);
  min-width: 0;
  padding: 26px;
  color: var(--color-white);

  h2 {
    max-width: 100%;
    margin: 1px 0 0;
    color: var(--color-white);
    font-family: var(--font-family-heading);
    font-size: 32px;
    font-weight: 800;
    line-height: 1.08;
    letter-spacing: -0.035em;
    text-wrap: balance;
    overflow-wrap: anywhere;
    text-shadow: 0 2px 14px
      color-mix(in srgb, var(--color-primary) 28%, transparent);
  }

  p {
    max-width: 460px;
    margin: 0;
    color: color-mix(in srgb, var(--color-white) 88%, transparent);
    font-size: 14px;
    font-weight: 500;
    line-height: 1.45;
    text-wrap: pretty;
  }
`;

export const ProductCategoryLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  max-width: 100%;
  padding: 6px 11px;
  border: 1px solid color-mix(in srgb, var(--color-white) 24%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--color-white) 94%, transparent);
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 750;
  line-height: 1.25;
  overflow-wrap: anywhere;
`;

export const ProductStatusLine = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 2px;
`;

export const ProductStatus = styled.span<{ $tone: "success" | "danger" }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 29px;
  padding: 5px 10px;
  border-radius: 999px;
  background: ${({ $tone }) =>
    $tone === "success"
      ? "var(--color-success-soft)"
      : "var(--color-danger-soft)"};
  color: ${({ $tone }) =>
    $tone === "success" ? "var(--color-success)" : "var(--color-danger)"};
  font-size: 12px;
  font-weight: 750;
  line-height: 1.2;
  svg {
    flex: 0 0 auto;
    font-size: 15px;
  }
`;

export const ProductMetrics = styled.section`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: stretch;
  gap: 13px;
  width: 100%;

  @container (max-width: 760px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @container (max-width: 520px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const ProductMetric = styled.div`
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  height: 68px;
  padding: 10px 13px;
  overflow: hidden;
  border: 1.5px solid
    color-mix(in srgb, var(--color-primary) 28%, var(--color-border));
  border-radius: 17px;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--color-primary-soft) 88%, var(--color-white)) 0%,
    var(--color-surface-muted) 72%,
    color-mix(in srgb, var(--color-primary-soft) 72%, var(--color-white)) 100%
  );
  box-shadow: 0 5px 14px
    color-mix(in srgb, var(--color-primary) 6%, transparent);

  &::after {
    content: "";
    position: absolute;
    z-index: -1;
    right: -18px;
    bottom: -44px;
    width: 150px;
    height: 82px;
    border-radius: 60% 0 0 0;
    background: color-mix(in srgb, var(--color-success) 13%, transparent);
    transform: rotate(-12deg);
    pointer-events: none;
  }

  &:nth-child(2) {
    border-color: color-mix(
      in srgb,
      var(--color-accent) 72%,
      var(--color-border)
    );
    background: linear-gradient(
      135deg,
      color-mix(in srgb, var(--color-accent) 13%, var(--color-white)) 0%,
      color-mix(in srgb, var(--color-accent) 9%, var(--color-surface)) 72%,
      color-mix(in srgb, var(--color-accent) 18%, var(--color-white)) 100%
    );

    &::after {
      background: color-mix(in srgb, var(--color-accent) 20%, transparent);
    }
    .metric-icon {
      background: color-mix(
        in srgb,
        var(--color-accent) 24%,
        var(--color-white)
      );
      color: var(--color-text);
    }
  }

  &:nth-child(3) {
    border-color: color-mix(
      in srgb,
      var(--color-success) 38%,
      var(--color-border)
    );
    background: linear-gradient(
      135deg,
      color-mix(in srgb, var(--color-success-soft) 84%, var(--color-white)) 0%,
      var(--color-surface-muted) 74%,
      color-mix(in srgb, var(--color-success-soft) 92%, var(--color-white)) 100%
    );
    &::after {
      background: color-mix(in srgb, var(--color-success) 15%, transparent);
    }
  }

  .metric-icon {
    display: grid;
    place-items: center;
    flex: 0 0 40px;
    width: 40px;
    height: 40px;
    border-radius: 15px;
    background: var(--color-primary);
    color: var(--color-white);
    font-size: 22px;
    box-shadow: 0 4px 10px
      color-mix(in srgb, var(--color-primary) 12%, transparent);
  }
  .metric-copy {
    display: flex;
    flex-direction: column;
    gap: 3px;
    min-width: 0;
  }

  .metric-copy > span,
  span {
    color: var(--color-text-secondary);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0;
    line-height: 1.2;
  }

  .metric-copy > strong,
  strong {
    color: var(--color-primary);
    font-family: var(--font-family-heading);
    font-size: 18px;
    font-weight: 750;
    line-height: 1.12;
    letter-spacing: -0.35px;
    overflow-wrap: anywhere;
  }

  &:nth-child(2) strong {
    color: color-mix(in srgb, var(--color-text) 88%, var(--color-accent));
  }
  &:nth-child(3) strong {
    color: var(--color-primary);
    font-size: 14px;
    font-weight: 750;
    line-height: 1.15;
    letter-spacing: 0;
  }

  &:nth-child(3) .metric-copy > span {
    font-size: 10px;
    line-height: 1.2;
  }

  @container (max-width: 520px) {
    min-height: 78px;
    padding: 12px 14px;
    border-radius: 13px;
    .metric-icon {
      flex-basis: 42px;
      width: 42px;
      height: 42px;
      border-radius: 12px;
    }
    strong {
      font-size: 18px;
    }
  }

`;

export const ProductFacts = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 0;
  width: 100%;
  border-top: 1px solid var(--color-border);
`;

export const ProductFact = styled.article`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
  padding: 17px 2px;
  border-bottom: 1px solid var(--color-border);

  .fact-mark {
    display: grid;
    place-items: center;
    flex: 0 0 43px;
    width: 43px;
    height: 43px;
    border-radius: 12px;
    background: var(--color-primary-soft);
    color: var(--color-primary);
    font-size: 22px;
  }

  .fact-copy {
    min-width: 0;
    padding-left: 12px;
    border-left: 2px solid var(--color-accent);
  }

  h3 {
    margin: 0 0 5px;
    color: var(--color-primary);
    font-family: var(--font-family-heading);
    font-size: 16px;
    font-weight: 800;
    line-height: 1.25;
    letter-spacing: -0.015em;
  }

  p {
    margin: 0;
    color: var(--color-text-secondary);
    font-size: 14px;
    font-weight: 450;
    line-height: 1.5;
    overflow-wrap: anywhere;
  }
`;

export const ProductChipList = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  width: 100%;
  min-width: 0;
`;

export const ProductChip = styled.span`
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  padding: 5px 9px;
  border: 1px solid
    color-mix(in srgb, var(--color-primary) 14%, var(--color-border));
  border-radius: 7px;
  background: var(--color-surface-muted);
  color: var(--color-primary);
  font-size: 12px;
  font-weight: 650;
  line-height: 1.35;
  overflow-wrap: anywhere;
`;

export const ProductDetailFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  width: 100%;

  @media (max-width: 760px) {
    justify-content: stretch;
  }
`;

interface ProductDetailActionProps {
  $variant?: "primary" | "outline" | "danger";
}

export const ProductDetailAction = styled.button<ProductDetailActionProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 48px;
  min-width: 0;
  padding: 0 17px;
  border: 1px solid
    ${({ $variant }) =>
      $variant === "primary"
        ? "var(--color-primary)"
        : $variant === "danger"
          ? "var(--color-danger)"
          : "color-mix(in srgb, var(--color-primary) 65%, var(--color-border))"};
  border-radius: 12px;
  background: ${({ $variant }) =>
    $variant === "primary"
      ? "var(--color-primary)"
      : $variant === "danger"
        ? "var(--color-danger)"
        : "var(--color-surface)"};
  color: ${({ $variant }) =>
    $variant === "primary" || $variant === "danger"
      ? "var(--color-white)"
      : "var(--color-primary)"};
  font: inherit;
  font-size: 0.84rem;
  font-weight: 750;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background var(--transition-fast),
    transform var(--transition-fast),
    box-shadow var(--transition-fast);

  svg {
    flex: 0 0 auto;
    font-size: 19px;
  }
  &:hover:not(:disabled) {
    background: ${({ $variant }) =>
      $variant === "primary"
        ? "var(--color-primary-hover)"
        : $variant === "danger"
          ? "var(--color-danger)"
          : "var(--color-primary-soft)"};
    transform: translateY(-1px);
    box-shadow: 0 5px 14px
      color-mix(in srgb, var(--color-primary) 12%, transparent);
  }
  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }

  @media (max-width: 760px) {
    flex: 1 1 calc(50% - 8px);
    padding-inline: 10px;
  }
  @media (max-width: 420px) {
    font-size: 0.75rem;
  }
`;

export const ProductDetailMore = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;

  .more-trigger {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 48px;
    padding: 0 15px;
    border: 1px solid var(--color-border-strong);
    border-radius: 12px;
    background: var(--color-surface);
    color: var(--color-text);
    font: inherit;
    font-size: 0.84rem;
    font-weight: 750;
    white-space: nowrap;
    cursor: pointer;
  }

  .more-trigger:hover {
    border-color: var(--color-primary);
    background: var(--color-primary-soft);
    color: var(--color-primary);
  }
  .more-menu {
    position: absolute;
    right: 0;
    bottom: calc(100% + 10px);
    z-index: 50;
    display: grid;
    gap: 3px;
    min-width: 218px;
    padding: 7px;
    border: 1px solid var(--color-border);
    border-radius: 13px;
    background: var(--color-surface);
    box-shadow: 0 16px 38px
      color-mix(in srgb, var(--color-primary) 18%, transparent);

    button {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      min-height: 42px;
      padding: 9px 11px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--color-text);
      font: inherit;
      font-size: 0.83rem;
      font-weight: 650;
      text-align: left;
      cursor: pointer;
    }
    button:hover {
      background: var(--color-primary-soft);
      color: var(--color-primary);
    }
    button.danger {
      color: var(--color-danger);
    }
    button.danger:hover {
      background: var(--color-danger-soft);
    }
  }

  @media (max-width: 760px) {
    flex: 1 1 calc(50% - 8px);
    .more-trigger {
      width: 100%;
    }
  }
`;

export const DeleteContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;

  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  padding: 13px 5px;
  text-align: center;

  @media (max-width: 380px) {
    gap: 12px;
    padding: 10px 2px;
  }
`;

interface DeleteIconProps {
  $danger: boolean;
}

export const DeleteIcon = styled.div<DeleteIconProps>`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 66px;
  height: 66px;
  flex: 0 0 66px;
  border-radius: 50%;

  background: ${({ $danger }) =>
    $danger ? "var(--color-danger-soft)" : "var(--color-success-soft)"};
  color: ${({ $danger }) =>
    $danger ? "var(--color-danger)" : "var(--color-success)"};

  font-size: 29px;

  @media (max-width: 380px) {
    width: 56px;
    height: 56px;
    flex-basis: 56px;
    font-size: 24px;
  }
`;

export const DeleteTitle = styled.h3`
  margin: 0;
  color: var(--color-primary);
  font-size: 1.25rem;
  font-weight: 800;
  line-height: 1.3;
  overflow-wrap: anywhere;

  @media (max-width: 380px) {
    font-size: 1.08rem;
  }
`;

export const DeleteDescription = styled.p`
  max-width: 520px;
  margin: 0;
  color: var(--color-text);
  font-size: 0.9rem;
  line-height: 1.5;
  overflow-wrap: anywhere;

  @media (max-width: 380px) {
    font-size: 0.82rem;
  }
`;

export const DeleteProductName = styled.strong`
  display: block;
  max-width: 100%;
  box-sizing: border-box;
  padding: 10px 16px;
  border-radius: 11px;

  background: var(--color-surface);
  color: var(--color-primary);
  font-size: 0.92rem;
  overflow-wrap: anywhere;
`;

export const DeleteActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;

  width: 100%;
  gap: 10px;
  margin-top: 8px;

  @media (max-width: 480px) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const DeleteButton = styled.button<DeleteIconProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 0;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 20px;

  border: none;
  border-radius: 11px;
  background: ${({ $danger }) =>
    $danger ? "var(--color-danger)" : "var(--color-success)"};
  color: var(--color-white);
  font: inherit;
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @media (max-width: 480px) {
    width: 100%;
    padding: 9px 10px;
    font-size: 0.8rem;
  }
`;

export const DeleteCancelButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  min-width: 0;
  min-height: 44px;
  box-sizing: border-box;
  padding: 10px 20px;

  border: 1px solid var(--color-border);
  border-radius: 11px;
  background: rgb(from var(--color-surface) r g b / 0);
  color: var(--color-primary);
  font: inherit;
  font-size: 0.86rem;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    background: var(--color-surface-muted);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @media (max-width: 480px) {
    width: 100%;
    padding: 9px 10px;
    font-size: 0.8rem;
  }
`;

/*
 * Estilos de edición: reutilizan la misma escala y estructura visual que Options.
 * Los únicos estilos exclusivos son los controles editables (foto, campos e inputs).
 */
export const ProductEditorContainer = ProductOptionsContainer;

export const ProductEditorHero = styled.section`
  display: grid;
  grid-template-columns: minmax(170px, 0.72fr) minmax(0, 1.55fr);
  align-items: stretch;
  gap: 19px;
  width: 100%;
  min-width: 0;
  padding: 18px;
  border-radius: 15px;
  background: var(--color-primary);
  color: var(--color-white);
  box-sizing: border-box;

  @container (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
`;

export const ProductEditorPhoto = styled.div`
  position: relative;
  min-width: 0;
  min-height: 178px;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--color-white) 24%, transparent);
  border-radius: 12px;
  background: color-mix(in srgb, var(--color-white) 10%, var(--color-primary));

  img {
    display: block;
    width: 100%;
    height: 100%;
    min-height: inherit;
    object-fit: cover;
  }
  > span {
    display: grid;
    place-items: center;
    min-height: inherit;
    color: color-mix(in srgb, var(--color-white) 78%, transparent);
    font-weight: 700;
  }
  label {
    position: absolute;
    right: 9px;
    bottom: 9px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 11px;
    border: 1px solid var(--color-border);
    border-radius: 9px;
    background: var(--color-white);
    color: var(--color-primary);
    font-size: 0.78rem;
    font-weight: 750;
    cursor: pointer;
  }
  input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  }
`;

export const ProductEditorFields = styled.div`
  display: grid;
  align-content: center;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  min-width: 0;

  @container (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const ProductEditorField = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  color: var(--color-white);
  font-size: 12px;
  font-weight: 750;

  &.wide {
    grid-column: 1 / -1;
  }

  input,
  textarea,
  select {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    min-height: 42px;
    padding: 10px 12px;
    border: 1px solid color-mix(in srgb, var(--color-white) 40%, transparent);
    border-radius: 10px;
    background: color-mix(in srgb, var(--color-white) 96%, transparent);
    color: var(--color-text);
    font: 500 0.88rem var(--font-family-base);
    outline: none;
    transition:
      border-color 0.16s ease,
      box-shadow 0.16s ease;
  }
  textarea {
    min-height: 68px;
    resize: vertical;
  }
  input:focus,
  textarea:focus,
  select:focus {
    border-color: var(--color-accent);
    box-shadow: 0 0 0 3px
      color-mix(in srgb, var(--color-accent) 22%, transparent);
  }
  small {
    color: color-mix(in srgb, var(--color-white) 78%, transparent);
    font-size: 0.7rem;
    font-weight: 500;
  }
`;

/* Hereda la tipografía y el ritmo de ProductMetric/.metric-copy. */
export const ProductEditorMetricValue = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
  width: 100%;

  label {
    color: var(--color-text-secondary);
    font-size: 11px;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: 0;
  }

  input {
    width: 100%;
    min-width: 0;
    min-height: 35px;
    padding: 0;
    border: 0;
    border-bottom: 1px solid transparent;
    outline: 0;
    background: transparent;
    color: var(--color-primary);
    font: 750 18px / 1.12 var(--font-family-heading);
    letter-spacing: -0.35px;
  }

  input:focus {
    border-bottom-color: var(--color-accent);
  }

  strong {
    color: var(--color-primary);
    font: 750 18px / 1.12 var(--font-family-heading);
    letter-spacing: -0.35px;
  }

  small {
    color: var(--color-text-secondary);
    font-size: 10px;
    font-weight: 700;
    line-height: 1.2;
  }
`;
/* Misma jerarquía que ProductFact/.fact-copy, con controles editables. */
export const ProductEditorFactBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
  width: 100%;

  > label {
    margin: 0 0 2px;
    color: var(--color-primary);
    font-family: var(--font-family-heading);
    font-size: 16px;
    font-weight: 800;
    line-height: 1.25;
  }
  input {
    width: 100%;
    min-width: 0;
    min-height: 40px;
    padding: 9px 11px;
    border: 1px solid var(--color-border);
    border-radius: 9px;
    background: var(--color-surface);
    color: var(--color-text);
    font: 500 0.86rem var(--font-family-base);
  }
  input:focus {
    outline: 2px solid color-mix(in srgb, var(--color-accent) 45%, transparent);
    outline-offset: 1px;
  }
  small {
    color: var(--color-text-secondary);
    font-size: 0.72rem;
    line-height: 1.4;
  }
`;

export const ProductEditorGarnishToggle = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-width: 0;
  border: 1px solid
    color-mix(in srgb, var(--color-primary) 13%, var(--color-border));
  border-radius: 11px;
  background: linear-gradient(
    120deg,
    var(--color-primary-soft),
    var(--color-surface-muted)
  );
  color: var(--color-primary);
  cursor: pointer;

  input {
    flex: 0 0 auto;
    width: 18px;
    height: 18px;
    accent-color: var(--color-primary);
  }
  small {
    color: var(--color-text-secondary);
    font-size: 0.7rem;
    line-height: 1.35;
  }

`;
