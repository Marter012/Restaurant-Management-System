import styled from "styled-components";

export const HistoryContainer = styled.div`
  width: 100%;
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(330px, 0.78fr) minmax(0, 1.22fr);
  align-items: start;
  gap: 18px;
  color: var(--color-text);

  @media (max-width: 1120px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
`;

export const HistoryExplorer = styled.section`
  min-width: 0;
  padding: 22px;
  border: 1px solid var(--color-border);
  border-radius: 18px;
  background: var(--color-white);
  box-shadow: 0 3px 0 var(--color-border);
  container-type: inline-size;

  @media (max-width: 640px) {
    padding: 15px;
    border-radius: 15px;
  }
`;

export const HistoryHeader = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 18px;
  padding-bottom: 19px;
  border-bottom: 1px solid var(--color-border);

  @container (max-width: 620px) {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
`;

export const HeaderTitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;

  > div {
    min-width: 0;
  }
`;

export const HeaderIcon = styled.div`
  width: 60px;
  height: 60px;
  flex: 0 0 60px;
  display: grid;
  place-items: center;
  border-radius: 17px;
  background: var(--color-primary);
  color: var(--color-white);
  svg {
    font-size: 1.65rem;
  }

  @container (max-width: 420px) {
    width: 52px;
    height: 52px;
    flex-basis: 52px;
    border-radius: 15px;
  }
`;

export const HeaderTitle = styled.h3`
  margin: 0;
  color: var(--color-primary-hover);
  font-size: clamp(1.15rem, 2.2cqi, 1.45rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  line-height: 1.12;
`;

export const HeaderDescription = styled.p`
  max-width: 310px;
  margin: 7px 0 0;
  color: var(--color-text-secondary);
  font-size: 0.84rem;
  line-height: 1.5;

  @container (max-width: 620px) {
    max-width: 100%;
  }
`;

export const MonthSelector = styled.div`
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr) 38px;
  align-items: center;
  gap: 5px;
  width: min(100%, 270px);
  min-width: 0;
  box-sizing: border-box;
  padding: 4px;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-surface-hover);

  @container (max-width: 620px) {
    width: 100%;
    justify-self: stretch;
  }
`;

export const MonthButton = styled.button`
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 10px;
  background: var(--color-white);
  color: var(--color-primary);
  cursor: pointer;
  transition:
    background 0.16s ease,
    transform 0.16s ease;
  &:hover {
    background: var(--color-primary-soft);
    transform: translateY(-1px);
  }
  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }
  svg {
    font-size: 1.2rem;
  }
`;

export const MonthTitle = styled.strong`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 0;
  overflow: hidden;
  color: var(--color-primary-hover);
  font-size: 0.86rem;
  font-weight: 850;
  text-transform: capitalize;
  white-space: nowrap;
  text-overflow: ellipsis;
  svg {
    flex: 0 0 auto;
    color: var(--color-accent);
    font-size: 1.1rem;
  }
`;

export const HistoryStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 9px;
  margin: 17px 0 20px;

  @media (max-width: 720px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  @media (max-width: 520px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin: 13px 0 16px;
  }
`;

export const HistoryStatCard = styled.div`
  position: relative;
  min-width: 0;
  min-height: 94px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 11px;
  padding: 12px;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 13px;
  background: var(--color-surface-hover);

  &:after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 3px;
    background: var(--color-accent);
  }
  @media (max-width: 520px) {
    min-height: 82px;
    padding: 10px;
  }
`;

export const HistoryStatIcon = styled.div<{
  $tone?: "primary" | "accent" | "soft";
}>`
  width: 27px;
  height: 27px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: var(--color-white);
  color: ${(p) =>
    p.$tone === "accent" ? "var(--color-accent)" : "var(--color-primary)"};
  svg {
    font-size: 1rem;
  }
`;

export const HistoryStatLabel = styled.span`
  display: block;
  color: var(--color-text-secondary);
  font-size: 0.66rem;
  font-weight: 750;
  line-height: 1.3;
`;

export const HistoryStatValue = styled.strong`
  display: block;
  margin-top: 3px;
  color: var(--color-primary-hover);
  font-size: clamp(0.86rem, 1.15vw, 1.04rem);
  font-weight: 900;
  letter-spacing: -0.025em;
  overflow-wrap: anywhere;
`;

export const HistoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  min-width: 0;
`;

export const HistoryListHeader = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(78px, 0.8fr) minmax(
      65px,
      0.65fr
    ) 34px;
  gap: 8px;
  padding: 0 10px 9px;
  color: var(--color-text-secondary);
  font-size: 0.63rem;
  font-weight: 900;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  span:nth-child(2),
  span:nth-child(3) {
    text-align: right;
  }
  @media (max-width: 760px) {
    display: none;
  }
`;

export const HistoryRow = styled.div<{ $selected?: boolean }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 38px;
  align-items: center;
  gap: 7px;
  padding: 8px 5px 8px 9px;
  border-top: 1px solid var(--color-border);
  border-left: 3px solid
    ${(p) =>
      p.$selected
        ? "var(--color-accent)"
        : "rgb(from var(--color-surface) r g b / 0)"};
  background: ${(p) =>
    p.$selected
      ? "var(--color-primary-soft)"
      : "rgb(from var(--color-surface) r g b / 0)"};
  transition:
    background 0.16s ease,
    border-color 0.16s ease;
  &:hover {
    background: var(--color-surface-hover);
  }
  &:last-child {
    border-bottom: 1px solid var(--color-border);
  }
`;

export const HistoryRowMain = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(78px, 0.8fr) minmax(
      65px,
      0.65fr
    ) 16px;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 6px 3px;
  border-radius: 7px;
  cursor: pointer;
  &:focus-visible {
    outline: 2px solid var(--color-accent);
    outline-offset: 2px;
  }
  @media (max-width: 760px) {
    grid-template-columns: minmax(0, 1fr) auto 16px;
  }
  @media (max-width: 430px) {
    grid-template-columns: minmax(0, 1fr) 16px;
  }
`;

export const RowDate = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  > span {
    width: 34px;
    height: 34px;
    flex: 0 0 34px;
    display: grid;
    place-items: center;
    border-radius: 9px;
    background: var(--color-surface-hover);
    color: var(--color-primary);
  }
  strong {
    display: block;
    color: var(--color-primary-hover);
    font-size: 0.78rem;
    font-weight: 850;
  }
`;

export const RowShift = styled.span<{ $night?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  margin-top: 4px;
  color: ${(p) => (p.$night ? "var(--color-primary)" : "var(--color-accent)")};
  font-size: 0.66rem;
  font-weight: 800;
  svg {
    font-size: 0.8rem;
  }
`;

export const RowSales = styled.strong`
  color: var(--color-primary-hover);
  font-size: 0.78rem;
  font-weight: 900;
  text-align: right;
  white-space: nowrap;
  @media (max-width: 430px) {
    grid-column: 1;
    grid-row: 2;
    justify-self: start;
    padding-left: 44px;
    text-align: left;
  }
`;

export const RowStatus = styled.span<{ $closed?: boolean }>`
  justify-self: end;
  padding: 5px 8px;
  border-radius: 6px;
  background: ${(p) =>
    p.$closed ? "var(--color-primary-soft)" : "var(--color-surface-hover)"};
  color: ${(p) => (p.$closed ? "var(--color-success)" : "var(--color-accent)")};
  font-size: 0.63rem;
  font-weight: 900;
  @media (max-width: 760px) {
    display: inline-flex;
    justify-self: start;
    grid-column: 2;
    grid-row: 1;
  }
  @media (max-width: 430px) {
    display: none;
  }
`;

export const RowArrow = styled.span`
  display: grid;
  place-items: center;
  color: var(--color-text-secondary);
  svg {
    font-size: 0.9rem;
  }
  @media (max-width: 430px) {
    grid-column: 2;
    grid-row: 1 / span 2;
  }
`;

export const PrintAction = styled.button`
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  background: var(--color-white);
  color: var(--color-primary);
  cursor: pointer;
  &:hover:not(:disabled) {
    border-color: var(--color-accent);
    background: var(--color-primary-soft);
  }
  &:disabled {
    opacity: 0.5;
    cursor: wait;
  }
  svg {
    font-size: 1.05rem;
  }
`;

export const EmptyMessage = styled.div`
  min-height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 8px;
  padding: 22px;
  border: 1px dashed var(--color-border);
  border-radius: 12px;
  color: var(--color-text-secondary);
  text-align: center;
  > svg {
    color: var(--color-accent);
    font-size: 1.55rem;
  }
  strong {
    color: var(--color-primary-hover);
    font-size: 0.88rem;
  }
  span {
    font-size: 0.76rem;
  }
`;

export const DetailPanel = styled.section`
  min-width: 0;
  height: auto;
  padding: 23px;
  border: 1px solid var(--color-primary);
  border-radius: 18px;
  background: var(--color-white);
  box-shadow: 0 5px 0 var(--color-primary);
  @media (max-width: 1120px) {
    max-height: none;
  }
  @media (max-width: 640px) {
    padding: 15px;
    border-radius: 15px;
  }
`;

export const DetailEmptyState = styled.div`
  min-height: 390px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding: 28px;
  text-align: center;
  @media (max-width: 640px) {
    min-height: 190px;
    padding: 18px 10px;
  }
`;
export const DetailEmptyIcon = styled.div`
  width: 62px;
  height: 62px;
  display: grid;
  place-items: center;
  border-radius: 17px;
  background: var(--color-primary);
  color: var(--color-white);
  svg {
    font-size: 1.8rem;
  }
`;
export const DetailEmptyTitle = styled.h3`
  margin: 17px 0 6px;
  color: var(--color-primary-hover);
  font-size: 1.08rem;
  font-weight: 900;
`;
export const DetailEmptyDescription = styled.p`
  max-width: 350px;
  margin: 0;
  color: var(--color-text-secondary);
  font-size: 0.8rem;
  line-height: 1.6;
`;

export const DetailHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 17px;
  border-bottom: 1px solid var(--color-border);
  @media (max-width: 650px) {
    flex-direction: column;
  }
`;
export const DetailHeaderTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 0;
  color: var(--color-primary-hover);
  font-size: 1.08rem;
  font-weight: 900;
  letter-spacing: -0.025em;
`;
export const DetailHeaderIcon = styled.span`
  display: inline-grid;
  place-items: center;
  color: var(--color-accent);
  svg {
    font-size: 1.35rem;
  }
`;
export const DetailHeaderDescription = styled.p`
  margin: 5px 0 0 31px;
  color: var(--color-text-secondary);
  font-size: 0.74rem;
`;
export const DetailHeaderActions = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
  flex-shrink: 0;
  flex-wrap: wrap;
  @media (max-width: 650px) {
    width: 100%;
  }
`;
export const DetailCloseButton = styled.button`
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  background: var(--color-surface-hover);
  color: var(--color-text-secondary);
  cursor: pointer;
  &:hover {
    color: var(--color-primary);
    background: var(--color-primary-soft);
  }
`;
export const PrintDetailButton = styled.button`
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 0 12px;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  background: var(--color-white);
  color: var(--color-primary);
  font-size: 0.73rem;
  font-weight: 850;
  cursor: pointer;
  &:hover:not(:disabled) {
    border-color: var(--color-accent);
    background: var(--color-primary-soft);
  }
  &:disabled {
    opacity: 0.55;
    cursor: wait;
  }
`;
export const EditCashButton = styled.button`
  min-height: 36px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 0 12px;
  border: 0;
  border-radius: 9px;
  background: var(--color-primary);
  color: var(--color-white);
  font-size: 0.73rem;
  font-weight: 850;
  cursor: pointer;
  transition:
    transform 0.16s ease,
    opacity 0.16s ease;
  &:hover {
    transform: translateY(-1px);
    opacity: 0.92;
  }
  svg {
    font-size: 1rem;
  }
`;

export const CashIdentityCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 16px;
  padding: 16px 17px;
  border-radius: 12px;
  background: var(--color-primary);
  color: var(--color-white);
  @media (max-width: 520px) {
    align-items: flex-start;
    padding: 13px;
  }
`;
export const CashIdentityMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;
export const CashIdentityDate = styled.strong`
  color: var(--color-white);
  font-size: 1rem;
  font-weight: 900;
`;
export const CashIdentityMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-white);
  opacity: 0.85;
  font-size: 0.73rem;
  font-weight: 650;
`;
export const ShiftBadge = styled.span<{ $night?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 6px;
  background: var(--color-white);
  color: var(--color-primary);
  font-size: 0.69rem;
  font-weight: 850;
`;
export const SummaryStatus = styled.span<{ $closed?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 10px;
  border-radius: 7px;
  background: var(--color-white);
  color: ${(p) => (p.$closed ? "var(--color-success)" : "var(--color-accent)")};
  font-size: 0.72rem;
  font-weight: 900;
`;

export const SummarySection = styled.section`
  min-width: 0;
  margin-top: 16px;
  padding: 0;
  border: 0;
  background: rgb(from var(--color-surface) r g b / 0);
`;
export const SummarySectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--color-border);
`;
export const SummarySectionTitle = styled.h4`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--color-primary-hover);
  font-size: 0.82rem;
  font-weight: 900;
  svg {
    color: var(--color-accent);
    font-size: 1.05rem;
  }
`;
export const SectionTag = styled.span`
  padding: 5px 8px;
  border-radius: 6px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 0.67rem;
  font-weight: 900;
`;
export const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 8px;
  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  @media (max-width: 360px) {
    grid-template-columns: 1fr;
  }
`;
export const SummaryCard = styled.div`
  min-width: 0;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: var(--color-surface-hover);
`;
export const SummaryCardLabel = styled.span`
  display: block;
  color: var(--color-text-secondary);
  font-size: 0.66rem;
  font-weight: 750;
  line-height: 1.35;
`;
export const SummaryCardValue = styled.strong`
  display: block;
  margin-top: 6px;
  color: var(--color-primary-hover);
  font-size: clamp(0.8rem, 1vw, 0.98rem);
  font-weight: 900;
  overflow-wrap: anywhere;
`;
export const DetailColumns = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 20px;
  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;
export const DetailGrid = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;
export const DetailItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 0;
  border-bottom: 1px solid var(--color-border);
  &:last-child {
    border: 0;
  }
`;
export const DetailItemLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--color-text);
  font-size: 0.73rem;
  font-weight: 650;
`;
export const DetailItemValue = styled.strong`
  color: var(--color-primary-hover);
  font-size: 0.76rem;
  font-weight: 900;
`;
export const DetailItemIcon = styled.span`
  width: 25px;
  height: 25px;
  flex: 0 0 25px;
  display: grid;
  place-items: center;
  border-radius: 7px;
  background: var(--color-surface-hover);
  color: var(--color-primary);
  font-size: 0.88rem;
`;
export const CashCalculation = styled.div`
  padding: 14px;
  border: 1px solid var(--color-border);
  border-radius: 11px;
  background: var(--color-surface-hover);
`;
export const CalculationTitle = styled.strong`
  display: block;
  margin-bottom: 8px;
  color: var(--color-primary-hover);
  font-size: 0.76rem;
  font-weight: 900;
`;
export const CalculationRow = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text-secondary);
  font-size: 0.72rem;
  strong {
    color: var(--color-text);
    font-size: 0.73rem;
    white-space: nowrap;
  }
`;
export const CalculationResult = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin: 8px 0;
  padding: 11px 12px;
  border-radius: 8px;
  background: var(--color-primary);
  color: var(--color-white);
  font-size: 0.76rem;
  font-weight: 900;
`;
export const DifferenceBox = styled.div<{
  $tone: "positive" | "negative" | "neutral";
}>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 10px;
  padding: 12px;
  border: 1px solid
    ${(p) =>
      p.$tone === "negative"
        ? "var(--color-danger-soft)"
        : "var(--color-primary-soft)"};
  border-radius: 9px;
  background: ${(p) =>
    p.$tone === "negative"
      ? "var(--color-danger-soft)"
      : "var(--color-primary-soft)"};
  color: ${(p) =>
    p.$tone === "negative" ? "var(--color-danger)" : "var(--color-primary)"};
`;
export const DifferenceLabel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
  strong {
    font-size: 0.78rem;
  }
  span {
    font-size: 0.68rem;
  }
`;
export const DifferenceValue = styled.strong`
  font-size: 1.05rem;
  font-weight: 950;
`;
export const TurnInfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  @media (max-width: 460px) {
    grid-template-columns: 1fr;
  }
`;
export const TurnInfoCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 11px;
  border: 1px solid var(--color-border);
  border-radius: 9px;
  background: var(--color-surface-hover);
  span {
    color: var(--color-text-secondary);
    font-size: 0.7rem;
    font-weight: 750;
  }
  strong {
    color: var(--color-primary-hover);
    font-size: 0.73rem;
  }
`;

export const EditModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1500;
  display: grid;
  place-items: center;
  padding: 18px;
  background: var(rgb(from var(--color-text) r g b / 0.55));
  backdrop-filter: blur(5px);
`;
export const EditModal = styled.div`
  width: min(620px, 100%);
  max-height: min(90dvh, 850px);
  overflow: auto;
  padding: 22px;
  border: 1px solid var(--color-border);
  border-radius: 17px;
  background: var(--color-white);
  box-shadow: 0 24px 80px 0 16px 40px
    color-mix(
      in srgb,
      var(--color-text) 12%,
      color-mix(in srgb, var(--color-surface) 0%, var(--color-surface) 0%)
    );
  @media (max-width: 600px) {
    max-height: 94dvh;
    padding: 16px;
    border-radius: 14px;
  }
`;
export const EditModalHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 15px;
  border-bottom: 1px solid var(--color-border);
  p {
    margin: 5px 0 0;
    color: var(--color-text-secondary);
    font-size: 0.76rem;
  }
`;
export const EditModalTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 0;
  color: var(--color-primary-hover);
  font-size: 1.1rem;
  font-weight: 900;
  svg {
    color: var(--color-accent);
  }
`;
export const EditModalClose = styled.button`
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-surface-hover);
  color: var(--color-primary);
  cursor: pointer;
  &:disabled {
    opacity: 0.5;
  }
`;
export const EditNotice = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-size: 0.74rem;
  font-weight: 750;
  svg {
    font-size: 1rem;
  }
`;
export const EditForm = styled.form`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 13px;
  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;
export const EditField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  label {
    color: var(--color-primary-hover);
    font-size: 0.73rem;
    font-weight: 850;
  }
  input,
  select {
    width: 100%;
    min-height: 42px;
    box-sizing: border-box;
    padding: 0 11px;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    background: var(--color-white);
    color: var(--color-text);
    font-size: 0.8rem;
    outline: none;
    &:focus {
      border-color: var(--color-accent);
      box-shadow: 0 0 0 3px var(--color-primary-soft);
    }
    &:disabled {
      opacity: 0.55;
      background: var(--color-surface-hover);
    }
  }
`;
export const EditError = styled.div`
  grid-column: 1/-1;
  padding: 10px 12px;
  border: 1px solid var(--color-danger-soft);
  border-radius: 8px;
  background: var(--color-danger-soft);
  color: var(--color-danger);
  font-size: 0.75rem;
  font-weight: 750;
`;
export const EditActions = styled.div`
  grid-column: 1/-1;
  display: flex;
  justify-content: flex-end;
  gap: 9px;
  margin-top: 5px;
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
  @media (max-width: 460px) {
    flex-direction: column-reverse;
  }
`;
export const EditCancelButton = styled.button`
  min-height: 40px;
  padding: 0 15px;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  background: var(--color-white);
  color: var(--color-text-secondary);
  font-weight: 850;
  cursor: pointer;
  &:disabled {
    opacity: 0.5;
  }
  @media (max-width: 460px) {
    width: 100%;
  }
`;
export const EditSaveButton = styled.button`
  min-height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 0 16px;
  border: 0;
  border-radius: 8px;
  background: var(--color-primary);
  color: var(--color-white);
  font-weight: 900;
  cursor: pointer;
  &:disabled {
    opacity: 0.55;
    cursor: wait;
  }
  svg {
    font-size: 1rem;
  }
  @media (max-width: 460px) {
    width: 100%;
  }
`;
