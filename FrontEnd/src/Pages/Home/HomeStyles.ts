import styled from "styled-components";

export const HomeShell = styled.div`
  width: min(100%, 1480px);
  min-width: 0;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 15px;
  color: var(--color-text);
  font-family: var(--font-family-base);

  @media (max-width: 760px) { gap: 13px; }
`;

export const TopBar = styled.header`
  min-height: 54px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 0 10px;
  border-bottom: 1px solid var(--color-border);

  @media (max-width: 540px) { align-items: flex-start; }
`;

export const Breadcrumb = styled.div`
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);

  > strong { color: var(--color-text); font-weight: 700; }

  @media (max-width: 540px) { gap: 6px; font-size: 11px; }
`;

export const BreadcrumbBrand = styled.div`
  min-width: 0;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  color: var(--color-text);
  font-weight: 650;

  svg { flex: 0 0 auto; width: 18px; height: 18px; color: var(--color-primary); }
  span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  @media (max-width: 540px) { max-width: 170px; }
`;

export const TopTools = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 0 0 auto;

  @media (max-width: 540px) { gap: 5px; }
`;

export const DatePill = styled.div`
  min-height: 38px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  color: var(--color-text-secondary);
  background: var(--color-surface);
  font-size: var(--font-size-xs);
  white-space: nowrap;
  box-shadow: 0 2px 5px rgb(24 58 48 / 4%);

  svg { width: 16px; height: 16px; color: var(--color-primary); }

  @media (max-width: 540px) { min-height: 36px; padding: 0 8px; span { display: none; } }
`;

export const IconButton = styled.button`
  position: relative;
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 0;
  border-left: 1px solid var(--color-border);
  border-radius: 0;
  background: transparent;
  color: var(--color-primary);
  cursor: pointer;

  &:hover { color: var(--color-primary-hover); }
  svg { width: 21px; height: 21px; }
`;

export const NotificationDot = styled.span`
  position: absolute;
  top: 5px;
  right: 5px;
  width: 9px;
  height: 9px;
  border: 1px solid var(--color-surface);
  border-radius: 50%;
  background: var(--color-danger);
`;

export const TopAvatar = styled.div`
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--color-accent);
  color: var(--color-primary-deep);
  border: 1px solid var(--color-border);
  font-size: var(--font-size-xs);
  font-weight: 800;
`;

export const WelcomeHeader = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;

  @media (max-width: 760px) { align-items: flex-start; flex-direction: column; }
`;

export const Eyebrow = styled.p`
  margin: 0 0 4px;
  color: var(--color-text-secondary);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .07em;
  text-transform: uppercase;
`;

export const WelcomeTitle = styled.h1`
  margin: 0;
  color: var(--color-primary);
  font-family: var(--font-family-heading);
  font-size: clamp(1.7rem, 2.7vw, 2.35rem);
  line-height: 1.13;
  letter-spacing: -.045em;
  font-weight: 800;

  span { display: inline-block; font-size: .9em; }
`;

export const WelcomeDescription = styled.p`
  margin: 5px 0 0;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  line-height: 1.45;
`;

export const WelcomeActions = styled.div`
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  flex-wrap: wrap;
  gap: 9px;

  @media (max-width: 540px) { width: 100%; }
`;

export const ShiftButton = styled.button`
  min-height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 14px;
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-md);
  color: var(--color-text);
  background: var(--color-surface);
  font-size: var(--font-size-xs);
  font-weight: 650;
  cursor: pointer;

  svg { width: 17px; height: 17px; color: var(--color-primary); }
  &:hover { background: var(--color-surface-hover); }

  @media (max-width: 540px) { flex: 1; padding: 0 9px; }
`;

export const PrimaryButton = styled.button`
  min-height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 16px;
  border: 1px solid var(--color-primary);
  border-radius: var(--radius-md);
  background: var(--color-primary);
  color: var(--color-white);
  font-size: var(--font-size-xs);
  font-weight: 750;
  cursor: pointer;
  transition: background var(--transition-fast), transform var(--transition-fast);

  svg { width: 17px; height: 17px; }
  &:hover { background: var(--color-primary-hover); transform: translateY(-1px); }

  @media (max-width: 540px) { flex: 1; padding: 0 9px; }
`;

export const HeroBanner = styled.section<{ $image: string }>`
  position: relative;
  min-height: 194px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  overflow: hidden;
  padding: 24px 30px;
  border-radius: 17px;
  color: var(--color-white);
  background-image:
    linear-gradient(90deg, rgb(13 48 37 / 97%) 0%, rgb(13 48 37 / 88%) 43%, rgb(13 48 37 / 12%) 100%),
    url(${({ $image }) => $image});
  background-position: center, center;
  background-size: cover;
  box-shadow: 0 8px 22px rgb(24 58 48 / 10%);

  @media (max-width: 760px) { min-height: 205px; padding: 20px; }
`;

export const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 650px;
`;

export const HeroEyebrow = styled.p`
  margin: 0 0 4px;
  color: var(--color-accent);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .075em;
  text-transform: uppercase;
`;

export const HeroTitle = styled.h2`
  margin: 0;
  color: var(--color-white);
  font-family: var(--font-family-heading);
  font-size: clamp(1.45rem, 2.2vw, 1.95rem);
  line-height: 1.2;
  letter-spacing: -.035em;
  font-weight: 800;
`;

export const HeroDescription = styled.p`
  max-width: 520px;
  margin: 5px 0 12px;
  color: rgb(255 255 255 / 91%);
  font-size: var(--font-size-sm);
  line-height: 1.4;
`;

export const HeroAction = styled.button`
  min-height: 34px;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 0 15px;
  border: 0;
  border-radius: 999px;
  background: var(--color-accent);
  color: var(--color-primary-deep);
  font-size: var(--font-size-xs);
  font-weight: 800;
  cursor: pointer;

  svg { width: 15px; height: 15px; }
  &:hover { filter: brightness(1.05); }
`;

export const HeroStatus = styled.div`
  position: relative;
  z-index: 1;
  align-self: flex-end;
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid rgb(185 217 138 / 55%);
  border-radius: 999px;
  background: rgb(13 38 31 / 83%);
  color: var(--color-white);
  font-size: 11px;
  font-weight: 700;
  white-space: nowrap;

  @media (max-width: 760px) { display: none; }
`;

export const LiveDot = styled.span<{ $open: boolean }>`
  width: 9px;
  height: 9px;
  flex: 0 0 9px;
  border-radius: 50%;
  background: ${({ $open }) => $open ? "var(--color-success)" : "var(--color-text-light)"};
  box-shadow: ${({ $open }) => $open ? "0 0 0 3px rgb(83 194 105 / 18%)" : "none"};
`;

export const StatsGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 13px;

  @media (max-width: 1100px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: 540px) { gap: 9px; }
`;

export const StatCard = styled.article`
  min-width: 0;
  min-height: 106px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 15px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: 0 3px 12px rgb(24 58 48 / 5%);

  @media (max-width: 540px) { min-height: 96px; flex-direction: column; gap: 8px; padding: 11px; }
`;

export const StatIcon = styled.div<{ $tone: "sales" | "orders" | "ticket" | "products" }>`
  width: 43px;
  height: 43px;
  flex: 0 0 43px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  color: ${({ $tone }) => $tone === "ticket" ? "#A47A32" : $tone === "orders" ? "#527F45" : "var(--color-primary)"};
  background: ${({ $tone }) => $tone === "ticket" ? "#F7F0DF" : $tone === "orders" ? "#EAF1E4" : "var(--color-primary-soft)"};

  svg { width: 23px; height: 23px; }

  @media (max-width: 540px) { width: 34px; height: 34px; flex-basis: 34px; svg { width: 19px; height: 19px; } }
`;

export const StatContent = styled.div`
  min-width: 0;
  flex: 1;
`;

export const StatLabel = styled.p`
  margin: 0 0 4px;
  color: var(--color-text-secondary);
  font-size: 11px;
  font-weight: 650;
`;

export const StatValue = styled.strong`
  display: block;
  color: var(--color-text);
  font-family: var(--font-family-heading);
  font-size: clamp(1.25rem, 1.8vw, 1.65rem);
  letter-spacing: -.035em;
  line-height: 1.15;
  overflow-wrap: anywhere;

  @media (max-width: 540px) { font-size: 1.2rem; }
`;

export const StatFoot = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 7px;
  color: var(--color-text-secondary);
  font-size: 10px;
  line-height: 1.35;

  button {
    margin-left: auto;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--color-primary);
    font: inherit;
    font-weight: 800;
    cursor: pointer;
  }
  button svg { width: 12px; height: 12px; }
`;

export const Trend = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--color-success);
  font-weight: 700;
  svg { width: 13px; height: 13px; }
`;

export const WarningText = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--color-warning);
  font-weight: 750;
  svg { width: 13px; height: 13px; }
`;

export const DashboardGrid = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(340px, .88fr);
  gap: 14px;

  @media (max-width: 1100px) { grid-template-columns: 1fr; }
`;

export const Panel = styled.section`
  min-width: 0;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: 0 3px 12px rgb(24 58 48 / 5%);

  @media (max-width: 540px) { padding: 13px 11px; }
`;

export const PanelHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 13px;
`;

export const PanelHeading = styled.div`
  min-width: 0;
`;

export const PanelTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 0;
  color: var(--color-text);
  font-family: var(--font-family-heading);
  font-size: var(--font-size-md);
  font-weight: 800;
  letter-spacing: -.02em;

  > svg { width: 20px; height: 20px; flex: 0 0 auto; color: var(--color-primary); }
`;

export const PanelSubtitle = styled.p`
  margin: 3px 0 0 29px;
  color: var(--color-text-secondary);
  font-size: 11px;
  line-height: 1.4;
`;

export const PanelAction = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: 0 0 auto;
  padding: 3px 0;
  border: 0;
  background: transparent;
  color: var(--color-primary);
  font-size: var(--font-size-xs);
  font-weight: 800;
  cursor: pointer;

  svg { width: 14px; height: 14px; }
  &:hover { color: var(--color-primary-hover); }
`;

export const ChartLegend = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--color-text-secondary);
  font-size: 11px;
`;

export const ChartLegendDot = styled.span`
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--color-success);
`;

export const SalesChart = styled.div`
  min-width: 0;
  height: 190px;
  display: grid;
  grid-template-columns: 43px minmax(0, 1fr);
  gap: 7px;
  padding-top: 5px;
  border-top: 1px solid var(--color-border);
`;

export const ChartAxis = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 8px 0 25px;
  color: var(--color-text-secondary);
  font-size: 9px;
  text-align: right;
`;

export const ChartPlot = styled.div`
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
`;

export const ChartSvg = styled.svg`
  display: block;
  width: 100%;
  min-height: 0;
  flex: 1;
  overflow: visible;
`;

export const ChartGridLine = styled.line`
  stroke: var(--color-border);
  stroke-width: 1;
  stroke-dasharray: 3 4;
`;

export const ChartArea = styled.path`
  fill: var(--color-success-soft);
  opacity: .95;
`;

export const ChartLine = styled.path`
  fill: none;
  stroke: var(--color-primary);
  stroke-width: 3;
  stroke-linecap: round;
  stroke-linejoin: round;
`;

export const ChartPoint = styled.circle<{ $selected: boolean }>`
  fill: var(--color-surface);
  stroke: var(--color-primary);
  stroke-width: ${({ $selected }) => $selected ? 3 : 2};
  r: ${({ $selected }) => $selected ? 6 : 4};
`;

export const ChartLabels = styled.div`
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 0;
  padding-top: 3px;
`;

export const ChartLabel = styled.span<{ $selected: boolean }>`
  color: ${({ $selected }) => $selected ? "var(--color-primary)" : "var(--color-text-secondary)"};
  font-size: 10px;
  font-weight: ${({ $selected }) => $selected ? 800 : 550};
  text-align: center;
  text-transform: capitalize;
`;

export const ActivityList = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ActivityItem = styled.div`
  min-width: 0;
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 10px 0;
  border-bottom: 1px solid var(--color-border);

  &:first-child { padding-top: 2px; }
  &:last-child { border-bottom: 0; padding-bottom: 0; }
`;

export const ActivityIcon = styled.div<{ $tone: string }>`
  width: 33px;
  height: 33px;
  flex: 0 0 33px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  color: ${({ $tone }) => $tone === "cash" ? "var(--color-success)" : $tone === "promotions" ? "var(--color-warning)" : "var(--color-primary)"};
  background: ${({ $tone }) => $tone === "cash" ? "var(--color-success-soft)" : $tone === "promotions" ? "var(--color-warning-soft)" : "var(--color-primary-soft)"};

  svg { width: 17px; height: 17px; }
`;

export const ActivityCopy = styled.div`
  min-width: 0;
  flex: 1;
`;

export const ActivityTitle = styled.div`
  color: var(--color-text);
  font-size: 11px;
  font-weight: 750;
  line-height: 1.4;
`;

export const ActivityDescription = styled.p`
  margin: 3px 0 0;
  color: var(--color-text-secondary);
  font-size: 10px;
  line-height: 1.4;
  overflow-wrap: anywhere;
`;

export const ActivityTime = styled.time`
  flex: 0 0 auto;
  padding-top: 2px;
  color: var(--color-text-light);
  font-size: 10px;

  @media (max-width: 540px) { display: none; }
`;

export const EmptyState = styled.div`
  min-height: 105px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--color-text-secondary);
  text-align: center;
  font-size: var(--font-size-xs);

  svg { width: 22px; height: 22px; color: var(--color-text-light); }
`;

export const LowerGrid = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(300px, .88fr);
  gap: 14px;

  @media (max-width: 1100px) { grid-template-columns: 1fr; }
`;

export const OrdersTableWrap = styled.div`
  width: 100%;
  overflow-x: auto;
`;

export const OrdersTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  white-space: nowrap;

  th {
    padding: 9px 8px;
    border-bottom: 1px solid var(--color-border);
    background: var(--color-surface-muted);
    color: var(--color-text-secondary);
    font-size: 9px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: .045em;
  }
  th:first-child { border-radius: 8px 0 0 8px; }
  th:last-child { border-radius: 0 8px 8px 0; }
  td {
    padding: 11px 8px;
    border-bottom: 1px solid var(--color-border);
    color: var(--color-text);
    font-size: 11px;
  }
  tbody tr:last-child td { border-bottom: 0; }
  td > ${EmptyState} { min-height: 78px; }
`;

export const OrderNumber = styled.strong`
  color: var(--color-primary);
  font-weight: 800;
`;

export const OrderStatus = styled.span<{ $paid: boolean }>`
  display: inline-flex;
  align-items: center;
  padding: 5px 9px;
  border-radius: 20px;
  color: ${({ $paid }) => $paid ? "var(--color-success)" : "var(--color-warning)"};
  background: ${({ $paid }) => $paid ? "var(--color-success-soft)" : "var(--color-warning-soft)"};
  font-size: 10px;
  font-weight: 800;
`;

export const QuickGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 9px;

  @media (max-width: 540px) { grid-template-columns: 1fr; }
`;

export const QuickButton = styled.button`
  min-width: 0;
  min-height: 58px;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 9px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background: var(--color-surface);
  color: var(--color-text-secondary);
  text-align: left;
  cursor: pointer;
  transition: border-color var(--transition-fast), background var(--transition-fast);

  &:hover { border-color: var(--color-primary); background: var(--color-surface-hover); }
  > svg { width: 14px; height: 14px; flex: 0 0 auto; margin-left: auto; color: var(--color-primary); }
`;

export const QuickIcon = styled.span`
  width: 34px;
  height: 34px;
  flex: 0 0 34px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  color: var(--color-primary);
  background: var(--color-primary-soft);

  svg { width: 18px; height: 18px; }
`;

export const QuickCopy = styled.span`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;

  strong { color: var(--color-text); font-size: 10px; font-weight: 800; }
  small { color: var(--color-text-secondary); font-size: 9px; line-height: 1.3; }
`;

export const ActivityModalContent = styled.div`
  width: 100%;
  min-width: 0;
`;

export const ActivityListModal = styled.div`
  max-height: min(60vh, 560px);
  overflow-y: auto;
  padding-right: 5px;
`;

export const ActivityRow = styled.div`
  display: grid;
  grid-template-columns: minmax(90px, .35fr) minmax(0, 1fr) auto;
  align-items: start;
  gap: 12px;
  padding: 13px 2px;
  border-bottom: 1px solid var(--color-border);
  font-size: var(--font-size-xs);

  strong { color: var(--color-text); }
  span { color: var(--color-text-secondary); line-height: 1.5; }
  time { color: var(--color-text-light); font-size: 10px; }
`;
