import styled from "styled-components";

export const Shade = styled.div`
  position: fixed;
  inset: 0;
  z-index: 145;
  display: grid;
  place-items: center;
  padding: 20px;
  background: var(--literal-2e9bdfae);
  backdrop-filter: blur(7px);
`;

export const Card = styled.section`
  position: relative;
  width: min(100%, 430px);
  padding: 34px 30px 28px;
  border: 1px solid var(--literal-8c762d36);
  border-radius: 24px;
  background: linear-gradient(155deg, var(--literal-6aaa006d)df8 0%, var(--literal-c3aababd) 100%);
  text-align: center;
  box-shadow: 0 28px 80px var(--literal-0f3fb63a);
  color: var(--literal-0b7279cd);

  > svg {
    display: block;
    margin: 0 auto 14px;
    color: var(--literal-98b53ca1);
  }

  h3 { margin: 0 28px 10px; font-size: 1.35rem; line-height: 1.2; }
  p { margin: 0; font-size: .94rem; line-height: 1.65; color: var(--literal-9de0e65f); }

  .actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 11px;
    margin-top: 25px;
  }

  button {
    min-height: 48px;
    padding: 10px 14px;
    border: 1px solid var(--literal-d79215a2);
    border-radius: 13px;
    background: var(--literal-b720efa2);
    color: var(--literal-8648c03f);
    font: inherit;
    font-size: .88rem;
    font-weight: 800;
    cursor: pointer;
    transition: transform .18s ease, box-shadow .18s ease, background .18s ease;
  }

  button:hover { transform: translateY(-1px); box-shadow: 0 7px 18px var(--literal-111d2966); }
  button:disabled { opacity: .6; cursor: wait; transform: none; }
  .yes { background: var(--literal-0b7279cd); color: var(--literal-6aaa006d)8ef; border-color: var(--literal-0b7279cd); }
  .close {
    position: absolute; top: 12px; right: 12px;
    display: grid; place-items: center; width: 36px; height: 36px;
    padding: 0; border: 0; border-radius: 50%; background: transparent;
    color: var(--literal-ce99e89d);
  }

  @media (max-width: 420px) {
    padding: 30px 20px 22px;
    .actions { grid-template-columns: 1fr; }
  }
`;
