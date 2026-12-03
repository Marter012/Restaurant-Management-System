import styled from "styled-components";

export const NotificationPanel = styled.aside`
  position: static;
  display: grid;
  flex: 0 0 100%;
  order: -1;
  gap: 10px;
  box-sizing: border-box;
  width: 100%;
  margin: 12px 0 0;
  padding: 14px;
  border: 1px solid var(--app-border, #ead8c7);
  border-radius: 14px;
  background: var(--app-surface, #fffaf3);
  box-shadow: 0 5px 18px rgb(46 30 20 / 7%);
`;

export const NotificationHeading = styled.strong`
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--app-primary, #4b2819);
  font-size: .9rem;
`;

export const NotificationStatus = styled.small<{ $kind: "info" | "success" | "error" }>`
  display: block;
  color: ${({ $kind }) => $kind === "error"
    ? "var(--app-danger, #a6382f)"
    : $kind === "success"
      ? "var(--app-success, #28704d)"
      : "var(--app-muted, #74675e)"};
  font-size: .76rem;
  line-height: 1.5;
`;

export const NotificationAction = styled.button<{ $enabled: boolean }>`
  justify-self: start;
  min-height: 40px;
  padding: 9px 13px;
  border: 1px solid ${({ $enabled }) => $enabled ? "var(--app-border, #ead8c7)" : "var(--app-primary, #4b2819)"};
  border-radius: 9px;
  background: ${({ $enabled }) => $enabled ? "transparent" : "var(--app-primary, #4b2819)"};
  color: ${({ $enabled }) => $enabled ? "var(--app-primary, #4b2819)" : "#fff"};
  font: inherit;
  font-size: .78rem;
  font-weight: 800;
  cursor: pointer;
  &:hover:not(:disabled) { filter: brightness(.96); }
  &:focus-visible { outline: 3px solid color-mix(in srgb, var(--app-accent, #b87942) 45%, transparent); outline-offset: 2px; }
  &:disabled { opacity: .65; cursor: wait; }
`;
