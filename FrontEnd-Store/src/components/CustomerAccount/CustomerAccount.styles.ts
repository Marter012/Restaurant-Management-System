import styled, { keyframes } from "styled-components";
const spin = keyframes`to{transform:rotate(360deg)}`;
export const AccountPage = styled.main`
  width: min(1180px, calc(100% - 36px));
  margin: 0 auto;
  padding: 30px 0 60px;
  min-height: 65vh;
`;
export const AccountHeading = styled.header`
  margin: 0 0 26px;
  span {
    font-size: 0.72rem;
    font-weight: 950;
    letter-spacing: 0.16em;
    color: var(--app-accent);
  }
  h1 {
    margin: 8px 0;
    color: var(--app-primary);
    font-size: clamp(1.8rem, 4vw, 2.6rem);
    letter-spacing: -0.055em;
  }
  p {
    margin: 0;
    color: var(--app-muted);
    font-size: 0.95rem;
  }
`;
export const AccountGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(260px, 0.78fr) minmax(0, 1.7fr);
  gap: 22px;
  align-items: start;
  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;
export const ProfileCard = styled.aside`
  padding: 25px;
  border: 1px solid var(--app-border);
  border-radius: 22px;
  background: var(--app-surface);
  box-shadow: 0 12px 35px var(--literal-7ca3c022);
  .eyebrow {
    display: block;
    margin-top: 18px;
    color: var(--app-accent);
    font-size: 0.68rem;
    font-weight: 950;
    letter-spacing: 0.14em;
  }
  h2 {
    margin: 7px 0 20px;
    color: var(--app-primary);
    font-size: 1.45rem;
  }
  .profile-note {
    margin: 18px 0 0;
    color: var(--app-muted);
    font-size: 0.78rem;
    line-height: 1.5;
  }
`;
export const ProfileAvatar = styled.div`
  display: grid;
  place-items: center;
  width: 66px;
  height: 66px;
  border-radius: 20px;
  background: color-mix(in srgb, var(--app-accent) 15%, var(--color-white));
  color: var(--app-primary);
`;
export const ProfileDetails = styled.div`
  display: grid;
  gap: 0;
  border-top: 1px solid var(--app-border);
`;
export const ProfileRow = styled.div`
  display: grid;
  gap: 5px;
  padding: 13px 0;
  border-bottom: 1px solid var(--app-border);
  span {
    font-size: 0.72rem;
    color: var(--app-muted);
  }
  strong {
    font-size: 0.9rem;
    color: var(--app-ink);
    overflow-wrap: anywhere;
  }
`;
export const OrdersPanel = styled.section`
  min-width: 0;
  padding: 23px;
  border: 1px solid var(--app-border);
  border-radius: 22px;
  background: var(--app-surface);
  box-shadow: 0 12px 35px var(--literal-7ca3c022);
`;
export const OrdersHeader = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 15px;
  margin-bottom: 19px;
  > div > span {
    font-size: 0.68rem;
    font-weight: 950;
    letter-spacing: 0.15em;
    color: var(--app-accent);
  }
  h2 {
    margin: 5px 0;
    color: var(--app-primary);
    font-size: 1.45rem;
  }
  p {
    margin: 0;
    color: var(--app-muted);
    font-size: 0.82rem;
    line-height: 1.5;
  }
  button {
    display: flex;
    align-items: center;
    gap: 7px;
    flex: none;
    padding: 9px 11px;
    border: 1px solid var(--app-border);
    border-radius: 11px;
    background: var(--app-surface);
    color: var(--app-primary);
    font-weight: 800;
    cursor: pointer;
  }
  button:disabled {
    opacity: 0.55;
  }
  .spin {
    animation: ${spin} 1s linear infinite;
  }
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;
export const LoginPanel = styled.section`
  width: min(100%, 470px);
  margin: 28px auto 55px;
  padding: 30px;
  border: 1px solid var(--app-border);
  border-radius: 24px;
  background: var(--app-surface);
  box-shadow: 0 18px 50px var(--literal-afd923da);
  .login-icon {
    display: grid;
    place-items: center;
    width: 60px;
    height: 60px;
    border-radius: 18px;
    background: color-mix(in srgb, var(--app-accent) 15%, var(--color-white));
    color: var(--app-primary);
  }
  h2 {
    margin: 17px 0 8px;
    color: var(--app-primary);
    font-size: 1.45rem;
  }
  p {
    margin: 0;
    color: var(--app-muted);
    font-size: 0.9rem;
    line-height: 1.6;
  }
  small {
    display: block;
    margin-top: 15px;
    color: var(--app-muted);
    font-size: 0.73rem;
    line-height: 1.5;
  }
`;
export const LoginField = styled.label`
  display: grid;
  gap: 8px;
  margin: 22px 0 12px;
  color: var(--app-primary);
  font-size: 0.8rem;
  font-weight: 900;
  input {
    width: 100%;
    height: 51px;
    box-sizing: border-box;
    padding: 0 14px;
    border: 1px solid var(--app-border);
    border-radius: 13px;
    background: var(--literal-6aaa006d);
    color: var(--app-ink);
    font: inherit;
    font-size: 0.95rem;
    outline: none;
  }
  input:focus {
    border-color: var(--app-accent);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--app-accent) 17%, transparent);
  }
`;
export const LoginButton = styled.button`
  width: 100%;
  min-height: 50px;
  border: 0;
  border-radius: 13px;
  background: var(--app-primary);
  color: var(--color-white);
  font-weight: 900;
  cursor: pointer;
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
export const OrderCards = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;
export const OrderMiniCard = styled.article`
  display: grid;
  gap: 10px;
  min-width: 0;
  padding: 13px;
  border: 1px solid var(--app-border);
  border-radius: 16px;
  background: var(--literal-6aaa006d);
  color: var(--app-ink);
  transition:
    border-color 0.18s,
    box-shadow 0.18s;
  &:hover {
    border-color: var(--app-accent);
    box-shadow: 0 9px 24px var(--literal-afd923da);
  }
`;
export const OrderCardOpenButton = styled.button`
  display: grid;
  gap: 12px;
  width: 100%;
  padding: 3px;
  text-align: left;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
`;
export const CardRefundButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  min-height: 42px;
  padding: 9px 12px;
  border: 1px solid var(--literal-92ccbab3);
  border-radius: 11px;
  background: var(--literal-6aaa006d)8f5;
  color: var(--literal-92d92ded);
  font-size: 0.76rem;
  font-weight: 850;
  line-height: 1.25;
  text-align: center;
  cursor: pointer;
  transition:
    background 0.16s,
    border-color 0.16s;
  &:hover {
    background: var(--literal-6aaa006d)1eb;
    border-color: var(--literal-e39c3093);
  }
  &:disabled {
    opacity: 0.55;
    cursor: wait;
  }
`;
export const OrderMiniTop = styled.div`
  display: grid;
  gap: 6px;
  > div {
    display: flex;
    justify-content: space-between;
    gap: 10px;
    align-items: center;
  }
  .order-number {
    font-size: 0.7rem;
    font-weight: 950;
    letter-spacing: 0.08em;
    color: var(--app-accent);
  }
  strong {
    color: var(--app-primary);
    font-size: 1.12rem;
  }
  .date {
    color: var(--app-muted);
    font-size: 0.74rem;
  }
`;
export const OrderBadges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;
export const Badge = styled.span<{
  $kind: "success" | "warning" | "muted" | "neutral";
}>`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 8px;
  border-radius: 999px;
  font-size: 0.68rem;
  font-weight: 850;
  color: ${(p) =>
    p.$kind === "success"
      ? "var(--literal-6043657a)"
      : p.$kind === "warning"
        ? "var(--literal-c75ea5f2)"
        : p.$kind === "muted"
          ? "var(--literal-ece3481f)"
          : "var(--literal-f3656ec8)"};
  background: ${(p) =>
    p.$kind === "success"
      ? "var(--literal-286e1454)"
      : p.$kind === "warning"
        ? "var(--literal-6aaa006d)2d8"
        : p.$kind === "muted"
          ? "var(--literal-54ccfd80)"
          : "var(--literal-5c5a8e6d)"};
`;
export const OrderMiniMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  color: var(--app-muted);
  font-size: 0.75rem;
  span {
    display: flex;
    align-items: center;
    gap: 5px;
  }
`;
export const EmptyOrders = styled.div`
  display: grid;
  justify-items: center;
  gap: 9px;
  min-height: 210px;
  align-content: center;
  padding: 25px;
  border: 1px dashed var(--app-border);
  border-radius: 16px;
  text-align: center;
  color: var(--app-muted);
  svg {
    color: var(--app-accent);
  }
  strong {
    color: var(--app-primary);
  }
  span {
    max-width: 440px;
    font-size: 0.82rem;
    line-height: 1.5;
  }
  button {
    padding: 9px 15px;
    border: 0;
    border-radius: 10px;
    background: var(--app-primary);
    color: var(--color-white);
    font-weight: 800;
    cursor: pointer;
  }
`;
export const InlineError = styled.p`
  color: var(--literal-b63cf8b8);
  font-size: 0.8rem;
`;
export const Logout = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 22px 0 0;
  padding: 10px 0;
  border: 0;
  background: transparent;
  color: var(--literal-b63cf8b8);
  font-weight: 850;
  cursor: pointer;
`;
export const DetailShade = styled.div`
  position: fixed;
  inset: 0;
  z-index: 190;
  display: grid;
  place-items: center;
  padding: 18px;
  background: var(--literal-d928e6d8);
  backdrop-filter: blur(7px);
`;
export const DetailModal = styled.section`
  width: min(100%, 680px);
  max-height: min(90dvh, 850px);
  overflow: auto;
  border: 1px solid var(--literal-6aaa006d)fffb8;
  border-radius: 22px;
  background: var(--app-surface);
  box-shadow: 0 25px 80px var(--literal-394941bb);
`;
export const DetailHeader = styled.header`
  position: sticky;
  top: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 19px 22px;
  border-bottom: 1px solid var(--app-border);
  background: var(--app-surface);
  span {
    font-size: 0.65rem;
    font-weight: 950;
    letter-spacing: 0.14em;
    color: var(--app-accent);
  }
  h2 {
    margin: 5px 0 0;
    color: var(--app-primary);
    font-size: 1.25rem;
  }
  button {
    display: grid;
    place-items: center;
    width: 38px;
    height: 38px;
    border: 1px solid var(--app-border);
    border-radius: 50%;
    background: var(--color-white);
    color: var(--app-primary);
    cursor: pointer;
  }
`;
export const DetailContent = styled.div`
  padding: 21px 22px 25px;
  h3 {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 22px 0 12px;
    color: var(--app-primary);
    font-size: 1rem;
  }
  .total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid var(--app-border);
    color: var(--app-muted);
    strong {
      font-size: 1.35rem;
      color: var(--app-primary);
    }
  }
  .refund-state {
    padding: 10px;
    border-radius: 10px;
    background: var(--literal-6aaa006d)2d8;
    color: var(--literal-968aa7ff);
    font-size: 0.82rem;
  }
  .refund-state {
    margin: 12px 0 0;
  }
`;
export const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;
export const DetailBlock = styled.div`
  display: grid;
  gap: 5px;
  padding: 12px;
  border: 1px solid var(--app-border);
  border-radius: 12px;
  background: var(--literal-6aaa006d);
  span {
    font-size: 0.7rem;
    color: var(--app-muted);
  }
  strong {
    font-size: 0.84rem;
    color: var(--app-ink);
    overflow-wrap: anywhere;
  }
`;
export const DetailItems = styled.div`
  display: grid;
  gap: 0;
  border: 1px solid var(--app-border);
  border-radius: 13px;
  background: var(--literal-6aaa006d);
`;
export const DetailItem = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 13px;
  border-bottom: 1px solid var(--app-border);
  &:last-child {
    border-bottom: 0;
  }
  div {
    display: grid;
    gap: 4px;
  }
  strong {
    font-size: 0.85rem;
    color: var(--app-ink);
  }
  span {
    font-size: 0.74rem;
    color: var(--app-muted);
  }
  b {
    var(--color-white)-space: nowrap;
    color: var(--app-primary);
    font-size: 0.85rem;
  }
`;
export const DetailActions = styled.div`
  display: flex;
  gap: 10px;
`;
export const ActionButton = styled.button`
  padding: 10px 14px;
  border: 1px solid var(--app-border);
  border-radius: 11px;
  background: var(--color-white);
  color: var(--app-primary);
  font-weight: 800;
`;
export const RefundButton = styled.button`
  width: 100%;
  min-height: 46px;
  margin-top: 12px;
  border: 1px solid var(--literal-92ccbab3);
  border-radius: 12px;
  background: var(--literal-6aaa006d)8f5;
  color: var(--literal-92d92ded);
  font-weight: 850;
  cursor: pointer;
  &:disabled {
    opacity: 0.6;
    cursor: wait;
  }
`;

export const ProfileEditFields = styled.div`
  display: grid;
  gap: 11px;
  margin-top: 16px;
  label {
    display: grid;
    gap: 6px;
    color: var(--app-muted);
    font-size: 0.7rem;
    font-weight: 800;
  }
  input {
    box-sizing: border-box;
    width: 100%;
    min-height: 41px;
    padding: 0 11px;
    border: 1px solid var(--app-border);
    border-radius: 10px;
    background: var(--literal-6aaa006d);
    color: var(--app-ink);
    font: inherit;
    font-size: 0.82rem;
    outline: none;
  }
  input:focus {
    border-color: var(--app-accent);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--app-accent) 15%, transparent);
  }
  input:disabled {
    background: var(--literal-d307cedf);
    color: var(--literal-dc2483f3);
    cursor: not-allowed;
  }
  .hint {
    font-size: 0.65rem;
    color: var(--app-muted);
    font-weight: 500;
  }
`;
export const SaveProfileButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  min-height: 43px;
  margin-top: 14px;
  border: 0;
  border-radius: 11px;
  background: var(--app-primary);
  color: var(--literal-6aaa006d);
  font-size: 0.8rem;
  font-weight: 900;
  cursor: pointer;
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const PayNowButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 40px;
  padding: 9px 12px;
  border: 1px solid var(--app-primary);
  border-radius: 11px;
  background: var(--app-primary);
  color: var(--literal-6aaa006d);
  font-size: 0.8rem;
  font-weight: 900;
  cursor: pointer;
  transition:
    transform 0.16s,
    filter 0.16s;
  &:hover {
    filter: brightness(1.08);
    transform: translateY(-1px);
  }
`;
export const PaymentCountdown = styled.div<{
  $expired: boolean;
  $urgent: boolean;
}>`
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 12px;
  border: 1px solid
    ${(p) => (p.$expired ? "var(--literal-c3782053)" : p.$urgent ? "var(--literal-d3e7fb6d)" : "var(--literal-1fbeb1f8)")};
  border-radius: 12px;
  background: ${(p) =>
    p.$expired ? "var(--literal-6aaa006d)0ed" : p.$urgent ? "var(--literal-6aaa006d)7e8" : "var(--literal-a456b908)"};
  color: ${(p) => (p.$expired ? "var(--literal-b63cf8b8)" : p.$urgent ? "var(--literal-21d3bf1c)" : "var(--literal-c55be0a7)")};
  font-size: 0.76rem;
  font-weight: 750;
  svg {
    flex: none;
  }
  strong {
    font-variant-numeric: tabular-nums;
    font-size: 0.95rem;
    letter-spacing: 0.04em;
  }
`;
export const RefundStatus = styled.div<{
  $kind: "requested" | "processing" | "approved" | "refunded";
}>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: 42px;
  padding: 9px 12px;
  border: 1px solid
    ${(p) =>
      p.$kind === "refunded"
        ? "var(--literal-e58a4eaf)"
        : p.$kind === "approved"
          ? "var(--literal-ae1e5f96)"
          : p.$kind === "processing"
            ? "var(--literal-25daa874)"
            : "var(--literal-4748aaa5)"};
  border-radius: 11px;
  background: ${(p) =>
    p.$kind === "refunded"
      ? "var(--literal-d3fca3ad)"
      : p.$kind === "approved"
        ? "var(--literal-ddc0e43c)"
        : p.$kind === "processing"
          ? "var(--literal-6aaa006d)3e8"
          : "var(--literal-6aaa006d)7e8"};
  color: ${(p) =>
    p.$kind === "refunded"
      ? "var(--literal-5ee1df2f)"
      : p.$kind === "approved"
        ? "var(--literal-c1c4862d)"
        : p.$kind === "processing"
          ? "var(--literal-856d11c9)"
          : "var(--literal-d1b5d51e)"};
  font-size: 0.76rem;
  font-weight: 850;
  line-height: 1.25;
  text-align: center;
  svg {
    flex: none;
  }
`;
