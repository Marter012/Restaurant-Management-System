import { Navigate, Route, Routes } from "react-router-dom";

import Home from "../../Pages/Home/Home.tsx";
import Products from "../../Pages/Products/Products.tsx";
import Garnishes from "../../Pages/Garnishes/Garnishes.tsx";
import Orders from "../../Pages/Orders/Orders.tsx";
import NewOrder from "../../Pages/NewOrder/NewOrder.tsx";
import CashRegister from "../../Pages/Cash/CashRegister.tsx";
import Login from "../../Pages/Login/Login.tsx";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute.tsx";
import PrivateLayout from "../PrivateLayout/PrivateLayout.tsx";
import Promotions from "../../Pages/Promotions/Promotions.tsx";
import Settings from "../../Pages/Settings/Settings.tsx";
import OnlineOrders from "../../Pages/OnlineOrders/OnlineOrders.tsx";
import { ContainerPage } from "../../Pages/PageStyles.ts";
import SettingsStore from "../../Pages/Settings/SettingsStore/SettingsStore.tsx";
import Invoicing from "../../Pages/Invoicing/Invoicing.tsx";
import Notifications from "../../Pages/Notifications/Notifications.tsx";
const SettingsStorePage = () => (
  <ContainerPage>
    <SettingsStore />
  </ContainerPage>
);

const Router = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<PrivateLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/garnishes" element={<Garnishes />} />
          <Route path="/promotions" element={<Promotions />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/orders/new" element={<NewOrder />} />
          <Route path="/orders/online-orders" element={<OnlineOrders />} />
          <Route path="/store" element={<SettingsStorePage />} />
          <Route path="/cashRegister" element={<CashRegister />} />
          <Route path="/invoicing" element={<Invoicing />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/notifications" element={<Notifications />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default Router;
