import styled from "styled-components";

export const ContainerManagePromotions = styled.div`
  width: 100%;
  min-height: 0;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  box-sizing: border-box;
  padding-bottom: 12px;

  .promotions-feedback {
    margin: 8px 0;
    color: var(--color-text-secondary);
  }

  @media (max-width: 700px) {
    gap: 12px;
  }
`;

export const CategoryTabs = styled.nav`
  width: 100%;
  min-height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding: 5px;
  overflow-x: auto;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 15px;
  box-shadow: 0 1px 4px color-mix(in srgb, var(--color-text) 4%, transparent);
  scrollbar-width: thin;
`;

export const CategoryTab = styled.button<{ $active: boolean }>`
  min-width: max-content;
  min-height: 46px;
  flex: 1 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  padding: 0 18px;
  border: 0;
  border-radius: 10px;
  background: ${({ $active }) =>
    $active ? "var(--color-primary)" : "rgb(from var(--color-surface) r g b / 0)"};
  color: ${({ $active }) =>
    $active ? "var(--color-white)" : "var(--color-text)"};
  font: inherit;
  font-size: 0.9rem;
  font-weight: 650;
  cursor: pointer;
  transition:
    background 0.18s ease,
    color 0.18s ease;

  svg {
    font-size: 1.15rem;
    flex: 0 0 auto;
  }
  &:hover {
    background: ${({ $active }) =>
      $active ? "var(--color-primary)" : "var(--color-surface-muted)"};
  }

  @media (max-width: 600px) {
    min-height: 40px;
    padding: 0 12px;
    gap: 7px;
    font-size: 0.8rem;
  }
`;

export const Filter = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: minmax(260px, 1fr) minmax(150px, 190px) auto;
  align-items: end;
  gap: 12px;

  .select-filter {
    display: grid;
    gap: 6px;
    min-width: 0;
    color: var(--color-text);
    font-size: 0.82rem;
    font-weight: 600;
  }

  @media (max-width: 1200px) {
    grid-template-columns:
      minmax(0, 1fr)
      minmax(130px, 0.7fr)
      minmax(0, 1fr);

    align-items: end;
    gap: 12px;
  }

  @media (max-width: 850px) {
    grid-template-columns: minmax(0, 1fr) minmax(130px, 0.6fr);
    .promotion-search {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr 1fr;
    gap: 9px;
    .promotion-search {
      grid-column: 1 / -1;
    }
  }
`;

export const FilterSelect = styled.select`
  width: 100%;
  height: 44px;
  padding: 0 13px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  font-size: 0.9rem;
  outline: none;
  cursor: pointer;
  &:focus {
    border-color: var(--color-accent);
  }
  @media (max-width: 520px) {
    height: 46px;
  }
`;

export const PromotionGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-content: start;
  align-items: stretch;
  gap: 14px;

  @media (max-width: 1250px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  @media (max-width: 1100px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 12px;
  }
  @media (max-width: 850px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (max-width: 560px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const PromotionCard = styled.article`
  min-width: 0;
  height: 100%;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow: visible;
  padding: 9px;
  border: 1px solid var(--color-border);
  border-radius: 15px;
  background: var(--color-surface);
  box-shadow: 0 2px 8px color-mix(in srgb, var(--color-text) 4%, color-mix(in srgb, var(--color-surface) 0%, var(--color-surface) 0%));
  cursor: pointer;
  transition:
    transform 0.18s ease,
    box-shadow 0.18s ease,
    border-color 0.18s ease;

  &:hover {
    transform: translateY(-2px);
    border-color: var(--color-primary-soft);
    box-shadow: 0 5px 14px color-mix(in srgb, var(--color-text) 6%, transparent);
  }
`;

export const PromotionImage = styled.div`
  height: 154px;
  min-height: 154px;
  flex: 0 0 154px;
  position: relative;
  overflow: visible;
  border-radius: 13px;
  background: var(--color-surface-muted);

  > img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 13px;
  }

  .promotion-card-menu {
    position: absolute;
    z-index: 5;
    top: 49px;
    right: 9px;
    width: min(190px, calc(100% - 18px));
    display: flex;
    flex-direction: column;
    gap: 3px;
    padding: 6px;
    border: 1px solid var(--color-border);
    border-radius: 11px;
    background: var(--color-surface);
    box-shadow: 0 12px 28px rgba(20, 30, 24, 0.16);

    button {
      width: 100%;
      min-height: 36px;
      padding: 8px 10px;
      border: 0;
      border-radius: 7px;
      color: var(--color-text);
      background: transparent;
      text-align: left;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;

      &:hover {
        color: var(--color-primary);
        background: var(--color-primary-soft);
      }

      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: -2px;
      }
    }
  }

  @media (max-width: 520px) {
    height: 180px;
  }
  .promotion-product-collage {
    position: absolute;
    inset: 0;
    display: grid;
    gap: 2px;
    overflow: hidden;
    border-radius: inherit;
    background: var(--color-surface-muted);
  }

                                            
  .promotion-product-collage--1 {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr);
  }

                                                                    
  .promotion-product-collage--2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: minmax(0, 1fr);
  }

                                                                       
  .promotion-product-collage--3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: minmax(0, 1fr);
  }

                                            
  .promotion-product-collage--4 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: repeat(2, minmax(0, 1fr));
  }

  .promotion-product-collage img {
    display: block;
    width: 100%;
    height: 100%;
    min-width: 0;
    min-height: 0;
    object-fit: cover;
  }

                                
  .promotion-product-collage--many {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-template-rows: repeat(2, minmax(0, 1fr));
  }
`;

export const PromotionBadge = styled.span<{
  $status: "active" | "inactive" | "scheduled" | "expired";
}>`
  position: absolute;
  z-index: 2;
  left: 11px;
  bottom: 11px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 27px;
  padding: 0 9px;
  border: 1px solid transparent;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 0.01em;
  backdrop-filter: blur(8px);
  background: ${({ $status }) =>
    $status === "active"
      ? "var(--color-success-soft)"
      : $status === "scheduled"
        ? "var(--color-warning-soft)"
        : "var(--color-danger-soft)"};
  color: ${({ $status }) =>
    $status === "active"
      ? "var(--color-success)"
      : $status === "scheduled"
        ? "var(--color-warning)"
        : "var(--color-danger)"};

  svg {
    width: 13px;
    height: 13px;
  }
`;

export const PromotionMenuButton = styled.button`
  position: absolute;
  z-index: 3;
  top: 9px;
  right: 9px;
  width: 35px;
  height: 35px;
  display: grid;
  place-items: center;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 10px;
  color: var(--color-primary);
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: background 160ms ease, transform 160ms ease;

  svg {
    width: 21px;
    height: 21px;
  }

  &:hover {
    background: var(--color-white);
    transform: scale(1.04);
  }

  &:focus-visible {
    outline: 3px solid var(--color-primary-soft);
    outline-offset: 2px;
  }
`;

export const PromotionCardContent = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 10px 10px 4px;
  h3 {
    min-height: 2.5em;
    margin: 0 0 5px;
    color: var(--color-text);
    font-size: 0.96rem;
    font-weight: 750;
    line-height: 1.25;
  }
  > p {
    min-height: 38px;
    margin: 0;
    color: var(--color-text);
    font-size: 0.82rem;
    line-height: 1.45;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`;

export const PromotionCardFooter = styled.div`
  flex: 0 0 auto;
  margin-top: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 9px;
  margin-top: 12px;

  strong {
    flex: 0 0 auto;
    padding: 7px 12px;
    border-radius: 12px;
    background: var(--color-surface-muted);
    color: var(--color-text);
    font-size: 0.98rem;
    font-weight: 800;
    white-space: nowrap;
  }
  span {
    min-width: 0;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    color: var(--color-text);
    font-size: 0.76rem;
    white-space: nowrap;
  }
  span svg {
    color: var(--color-primary);
    flex: 0 0 auto;
  }
  @media (max-width: 520px) {
    strong {
      font-size: 0.95rem;
    }
    span {
      font-size: 0.76rem;
    }
  }
`;

export const EmptyPromotions = styled.div`
  grid-column: 1 / -1;
  padding: 42px 20px;
  border: 1px dashed var(--color-border);
  border-radius: 16px;
  background: var(--color-surface);
  color: var(--color-text-secondary);
  text-align: center;
`;

export const AddPromotionButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  height: 44px;
  padding: 0 17px;
  border: 0;
  border-radius: 10px;
  background: var(--color-primary);
  color: var(--color-white);
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition:
    filter 0.2s ease,
    transform 0.2s ease;
  &:hover {
    filter: brightness(1.08);
  }
  &:active {
    transform: scale(0.98);
  }
  svg {
    width: 15px;
    height: 15px;
  }
  @media (max-width: 1300px) {
    width: 100%;
    height: 54px;
    min-height: 54px;
    padding: 0 12px;
    font-size: 0.85rem;
    white-space: nowrap;
    flex-shrink: 0;
  }
  @media (max-width: 600px) {
    width: 100%;
    height: 46px;
    min-height: 46px;
    padding: 0 8px;
    font-size: 0.76rem;
    white-space: nowrap;
  }
`;

export const PromotionActions = styled.div`
  width: 100%;
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 10px;
  box-sizing: border-box;
  padding-top: 14px;
  border-top: 1px solid var(--color-border);

  button {
    min-height: 44px;
    flex: 0 1 auto;
    min-width: 132px;
    padding: 10px 16px;
    border-radius: 9px;
    font-size: 0.84rem;
    font-weight: 750;
    transition:
      transform 0.16s ease,
      box-shadow 0.16s ease,
      background 0.16s ease;
  }

  button:active {
    transform: scale(0.98);
  }

  @media (max-width: 520px) {
    gap: 8px;
    button {
      flex: 1 1 calc(50% - 4px);
      min-width: 0;
    }
  }

  @media (max-width: 340px) {
    flex-direction: column-reverse;
    align-items: stretch;
    button {
      width: 100%;
      flex: 1 1 auto;
    }
  }
`;

                                                               
export const PromotionDetailsLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(260px, 0.88fr) minmax(0, 1.12fr);
  align-items: start;
  gap: 24px;
  width: 100%;
  min-width: 0;

  @media (max-width: 850px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
  }
`;

export const PromotionDetailsMain = styled.section`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;
  padding-right: 22px;
  border-right: 1px solid var(--color-border);

  > h3 {
    margin: 0;
    color: var(--color-primary);
    font-size: 1.18rem;
    font-weight: 800;
    line-height: 1.3;
    overflow-wrap: anywhere;
  }

  @media (max-width: 850px) {
    padding-right: 0;
    padding-bottom: 18px;
    border-right: 0;
    border-bottom: 1px solid var(--color-border);
  }
`;

export const PromotionDetailImage = styled.img`
  display: block;
  width: 100%;
  height: 210px;
  object-fit: cover;
  border: 1px solid var(--color-border);
  border-radius: 13px;
  background: var(--color-surface-muted);

  @media (max-width: 520px) {
    height: 170px;
  }
`;

export const PromotionDetailSummary = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  min-width: 0;

  > div {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 14px;
    padding: 12px 14px;
    border: 1px solid var(--color-border);
    border-radius: 10px;
    background: var(--color-surface);

    span {
      color: var(--color-text-secondary);
      font-size: 0.82rem;
    }

    strong {
      max-width: 65%;
      color: var(--color-primary);
      font-size: 0.88rem;
      font-weight: 750;
      text-align: right;
      overflow-wrap: anywhere;
    }
  }

  > h3 {
    margin: 0;
    color: var(--color-primary);
    font-size: 1.1rem;
  }

  > p {
    margin: 0;
    color: var(--color-text-secondary);
    font-size: 0.9rem;
    line-height: 1.5;
  }

  > strong {
    color: var(--color-primary);
    font-size: 0.95rem;
  }

  .error {
    color: var(--color-danger);
    font-weight: 650;
  }
`;

export const PromotionDetailsComposition = styled.section`
  display: flex;
  flex-direction: column;
  gap: 14px;
  min-width: 0;

  .section-heading {
    h3 {
      margin: 0;
      color: var(--color-primary);
      font-size: 1.12rem;
      font-weight: 800;
    }

    p {
      margin: 5px 0 0;
      color: var(--color-text-secondary);
      font-size: 0.82rem;
      line-height: 1.45;
    }
  }
`;
