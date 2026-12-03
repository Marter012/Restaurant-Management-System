import Router from "../Router/Routes.tsx";
import { LayoutContainer } from "./LayoutStyles.ts";
import PWAInstall from "../PWAInstall/PWAInstall.tsx";

const Layout = () => {
  return (
    <LayoutContainer>
      <Router />
      <PWAInstall />
    </LayoutContainer>
  );
};

export default Layout;
