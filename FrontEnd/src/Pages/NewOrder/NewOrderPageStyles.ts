import styled from "styled-components";
import { ContainerPage } from "../PageStyles.ts";

export const NewOrderPageLayout = styled(ContainerPage)`
  align-items: stretch;
  gap: 14px;
  height: 100dvh;
  min-height: 0;
  padding: 14px clamp(14px, 1.8vw, 26px) 28px;
  overflow-x: hidden;
  overflow-y: auto;

  @media (max-width: 1023px) {
    height: 100dvh;
    min-height: 0;
    padding: 10px 12px 24px;
    overflow-y: auto;
  }
`;

export const NewOrderPageContent = styled.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;

  > div {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    width: 100%;
    min-width: 0;
    min-height: 0;
    box-sizing: border-box;
  }

  @media (max-width: 1023px) {
    display: block;
    flex: 0 0 auto;

    > div {
      flex: 0 0 auto;
    }
  }
`;

export const NewOrderPageFooter = styled.footer`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 12px 0;
  @media (max-width: 600px) { > button { width: 100%; } }
`;
