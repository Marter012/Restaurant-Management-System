import styled, { css } from "styled-components";

type StepTone = "orange" | "yellow" | "pink" | "green";

export const Hero = styled.section<{ $image?: string | null }>`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: calc(100% - 48px);
  width: 100%;
  height: 100%;
  padding: clamp(28px, 4.2vw, 58px);
  border: 1px solid var(--literal-63993c0d);
  border-radius: 30px;
  color: var(--literal-4936d419);
  background: ${({ $image }) =>
    $image
      ? `linear-gradient(105deg, var(--literal-56a0ee75) 0%, var(--literal-2a31441e) 46%, var(--literal-89395ff7) 100%), url("${$image}") center/cover`
      : "radial-gradient(circle at 88% 10%, var(--literal-5fa52997) 0, transparent 27%), radial-gradient(circle at 8% 100%, var(--literal-3636e086) 0, transparent 30%), linear-gradient(125deg, var(--literal-6aaa006d)af3 0%, var(--literal-6aaa006d)3e7 54%, var(--literal-6aaa006d)8ee 100%)"};
  box-shadow: 0 24px 70px var(--literal-aa5247e4);

  @media (max-width: 760px) {
    width: calc(100% - 24px);
    min-height: 0;
    margin: 12px auto 32px;
    padding: 22px 17px;
    border-radius: 23px;
  }
`;

export const HeroBackdrop = styled.div`
  position: absolute;
  z-index: -1;
  inset: 0;
  overflow: hidden;
  pointer-events: none;

  span {
    position: absolute;
    display: block;
    border-radius: 50%;
    filter: blur(1px);
  }

  span:nth-child(1) {
    top: -120px;
    right: 27%;
    width: 250px;
    height: 250px;
    background: var(--literal-4a00e78a);
  }
  span:nth-child(2) {
    right: -80px;
    bottom: -145px;
    width: 360px;
    height: 360px;
    border: 1px solid var(--literal-2af848b4);
    box-shadow: 0 0 0 28px var(--literal-622afac7), 0 0 0 58px var(--literal-a05490a5);
  }
  span:nth-child(3) {
    right: 46%;
    bottom: 35px;
    width: 12px;
    height: 12px;
    background: var(--literal-2dd8b2c1);
    box-shadow: 22px -14px 0 var(--literal-b1b80a86), 42px 5px 0 var(--literal-344ce1a1);
  }
`;

export const HeroLayout = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(330px, .78fr);
  align-items: center;
  gap: clamp(28px, 5vw, 76px);
  max-width: 1320px;
  margin: 0 auto;

  @media (max-width: 980px) {
    grid-template-columns: minmax(0, 1fr) minmax(280px, .8fr);
    gap: 26px;
  }
  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 27px;
  }
`;

export const HeroMain = styled.div`
  min-width: 0;
`;

export const StoreStatusBadge = styled.div<{ $open: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 11px;
  max-width: 100%;
  margin-bottom: 29px;
  padding: 11px 15px;
  border: 1px solid ${({ $open }) => ($open ? "var(--literal-98427e5d)" : "var(--literal-a7ca3f87)")};
  border-radius: 15px;
  background: ${({ $open }) => ($open ? "var(--literal-5acb9a53)" : "var(--literal-6aaa006d)5e8")};
  color: ${({ $open }) => ($open ? "var(--literal-99863b7e)" : "var(--literal-bdb6a8cf)")};
  box-shadow: 0 8px 22px var(--literal-0565b716);

  .status-indicator {
    flex: 0 0 auto;
    width: 11px;
    height: 11px;
    border-radius: 50%;
    background: ${({ $open }) => ($open ? "var(--literal-234e4b5d)" : "var(--literal-e2529ff4)")};
    box-shadow: 0 0 0 5px ${({ $open }) => ($open ? "var(--literal-234e4b5d)1c" : "var(--literal-e2529ff4)1c")};
  }
  .status-copy { display: grid; gap: 2px; }
  .status-copy strong { font-size: .88rem; font-weight: 900; line-height: 1.2; }
  .status-copy small { color: var(--literal-88cf5397); font-size: .69rem; line-height: 1.35; }
  .status-check { margin-left: 4px; font-size: 1.12rem; }

  @media (max-width: 520px) {
    margin-bottom: 22px;
    padding: 10px 12px;
    .status-copy strong { font-size: .78rem; }
    .status-copy small { font-size: .64rem; }
  }
`;

export const HeroEyebrow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
  color: var(--literal-ac73ba8b);
  font-size: .72rem;
  font-weight: 900;
  letter-spacing: .12em;
  line-height: 1.4;
  text-transform: uppercase;

  .eyebrow-line { width: 27px; height: 2px; border-radius: 2px; background: var(--literal-864a454c); }
`;

export const HeroTitle = styled.h1`
  max-width: 720px;
  margin: 0;
  color: var(--literal-9f9e289e);
  font-size: clamp(2.45rem, 5vw, 4.55rem);
  font-weight: 950;
  letter-spacing: -.065em;
  line-height: .99;
  text-wrap: balance;

  @media (max-width: 520px) { font-size: clamp(2.25rem, 11vw, 3.35rem); }
`;

export const HeroDescription = styled.p`
  max-width: 590px;
  margin: 19px 0 0;
  color: var(--literal-c04e1410);
  font-size: clamp(.96rem, 1.25vw, 1.08rem);
  font-weight: 500;
  line-height: 1.72;
`;

export const HeroActions = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 27px;

  @media (max-width: 520px) {
    display: grid;
    grid-template-columns: 1fr;
  }
`;

const actionBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  min-height: 54px;
  padding: 0 22px;
  border: 0;
  border-radius: 14px;
  font-family: inherit;
  font-size: .88rem;
  font-weight: 900;
  text-decoration: none;
  cursor: pointer;
  transition: transform .18s ease, box-shadow .18s ease, background .18s ease;

  svg { font-size: 1.22rem; }
  &:hover { transform: translateY(-2px); }
  &:focus-visible { outline: 3px solid var(--literal-4936d419); outline-offset: 3px; }
  @media (max-width: 520px) { width: 100%; }
`;

export const PrimaryAction = styled.button`
  ${actionBase}
  background: linear-gradient(135deg, var(--literal-9eacff7b), var(--literal-136efeb9));
  color: var(--literal-6aaa006d);
  box-shadow: 0 10px 22px var(--literal-27049927);

  &:hover { background: linear-gradient(135deg, var(--literal-b5217276), var(--literal-12aed5ac)); box-shadow: 0 13px 26px var(--literal-3cc1e25a); }
`;

export const WhatsAppAction = styled.a<{ $disabled?: boolean }>`
  ${actionBase}
  border: 1px solid ${({ $disabled }) => ($disabled ? "var(--literal-517555a9)" : "var(--literal-66ef236e)")};
  background: ${({ $disabled }) => ($disabled ? "var(--literal-2265c88c)" : "var(--literal-592a2561)")};
  color: ${({ $disabled }) => ($disabled ? "var(--literal-c0dfc556)" : "var(--literal-deed146f)")};
  box-shadow: ${({ $disabled }) => ($disabled ? "none" : "0 8px 18px var(--literal-b50e0962)")};
  cursor: ${({ $disabled }) => ($disabled ? "not-allowed" : "pointer")};

  svg { font-size: 1.35rem; }
  &:hover { background: ${({ $disabled }) => ($disabled ? "var(--literal-2265c88c)" : "var(--literal-a4559a7d)")}; }
`;

export const HeroTrustLine = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px 19px;
  margin-top: 25px;
  color: var(--literal-8c29c9a1);
  font-size: .73rem;
  font-weight: 750;

  span { display: inline-flex; align-items: center; gap: 6px; }
  svg { color: var(--literal-ebc6c7a3); font-size: .98rem; }
`;

export const HowToCard = styled.aside`
  position: relative;
  padding: clamp(22px, 2.8vw, 34px);
  border: 1px solid var(--literal-d70bbfec);
  border-radius: 25px;
  background: var(--literal-f066d31b);
  box-shadow: 0 20px 48px var(--literal-a3c47178), inset 0 1px 0 var(--literal-6aaa006d);
  backdrop-filter: blur(14px);

  &::before {
    content: "";
    position: absolute;
    top: -8px;
    right: 28px;
    width: 52px;
    height: 16px;
    border-radius: 999px;
    background: var(--literal-2601ba5d);
    transform: rotate(8deg);
  }
`;

export const HowToHeader = styled.div`
  margin-bottom: 21px;

  .howto-kicker {
    display: inline-block;
    margin-bottom: 9px;
    color: var(--literal-ea72894f);
    font-size: .65rem;
    font-weight: 950;
    letter-spacing: .16em;
  }
  h2 {
    margin: 0;
    color: var(--literal-f47e4feb);
    font-size: clamp(1.25rem, 2vw, 1.65rem);
    font-weight: 950;
    letter-spacing: -.045em;
  }
  p { margin: 6px 0 0; color: var(--literal-853a268f); font-size: .8rem; }
`;

export const StepsList = styled.div`
  display: grid;
  gap: 13px;
`;

export const Step = styled.div`
  display: grid;
  grid-template-columns: 25px 43px minmax(0, 1fr);
  align-items: center;
  gap: 11px;
  min-width: 0;
  padding: 10px 11px;
  border: 1px solid var(--literal-e343a550);
  border-radius: 15px;
  background: var(--literal-6aaa006d)dfb;
  transition: transform .18s ease, border-color .18s ease, box-shadow .18s ease;

  &:hover { transform: translateX(3px); border-color: var(--literal-e9e46a41); box-shadow: 0 7px 16px var(--literal-0f389f53); }
`;

export const StepIndex = styled.span`
  color: var(--literal-68112cd0);
  font-size: .68rem;
  font-weight: 950;
  letter-spacing: .04em;
`;

export const StepIcon = styled.span<{ $tone: StepTone }>`
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 13px;
  font-size: 1.35rem;
  ${({ $tone }) => {
    const tones: Record<StepTone, { bg: string; color: string }> = {
      orange: { bg: "var(--literal-6aaa006d)0e4", color: "var(--literal-809865e3)" },
      yellow: { bg: "var(--literal-6aaa006d)6d9", color: "var(--literal-7371c1d3)" },
      pink: { bg: "var(--literal-1625219d)", color: "var(--literal-946842ea)" },
      green: { bg: "var(--literal-a6d58e11)", color: "var(--literal-761af70f)" },
    };
    return css`background: ${tones[$tone].bg}; color: ${tones[$tone].color};`;
  }}
`;

export const StepText = styled.div`
  display: grid;
  gap: 3px;
  min-width: 0;

  strong { color: var(--literal-5d44ae66); font-size: .82rem; font-weight: 900; }
  span { color: var(--literal-8f4295a7); font-size: .7rem; line-height: 1.4; }
`;

export const CardFootnote = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  padding-top: 15px;
  border-top: 1px dashed var(--literal-8a6e9b01);
  color: var(--literal-447390d4);
  font-size: .72rem;
  font-weight: 750;

  svg { color: var(--literal-1e49fd93); font-size: 1.1rem; }
`;
