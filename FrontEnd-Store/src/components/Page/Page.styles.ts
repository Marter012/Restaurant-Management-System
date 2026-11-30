import styled from "styled-components";

                                                                    
export const PageContainer = styled.main`
  box-sizing: border-box;
  min-height: 100vh;
  min-height: 100svh;
  margin: 0;
  padding: 0 0 calc(88px + env(safe-area-inset-bottom));
  color: var(--app-ink);
  background: linear-gradient(180deg, var(--literal-2849e4c3) 0%, var(--app-canvas) 48%, var(--literal-4ad9d7d0) 100%);
  & > * { box-sizing: border-box; }
`;
