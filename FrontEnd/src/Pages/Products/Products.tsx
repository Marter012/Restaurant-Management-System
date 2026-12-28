import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import {
  PackageIcon,
  WarningCircleIcon,
  XCircleIcon,
  CheckCircleIcon,
} from "@phosphor-icons/react";
import styled from "styled-components";

import ManageProducts from "../../components/ManageProducts/ManageProducts.tsx";
import PageHeader from "../../components/PageHeaders/PageHeaders.tsx";
import { ContainerPage } from "../PageStyles.ts";
import type { RootState } from "../../store/store.ts";

const ProductsKpiGrid = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
  width: 100%;
  margin-bottom: 2px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 480px) {
    gap: 9px;
  }
`;

const KpiCard = styled.article<{ $tone: "total" | "available" | "low" | "empty" }>`
  min-width: 0;
  min-height: 94px;
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  box-shadow: 0 3px 12px rgb(24 58 48 / 5%);

  @media (max-width: 600px) {
    min-height: 82px;
    gap: 9px;
    padding: 11px;
  }
`;

const KpiIcon = styled.div<{ $tone: "total" | "available" | "low" | "empty" }>`
  width: 43px;
  height: 43px;
  flex: 0 0 43px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  color: ${({ $tone }) =>
    $tone === "low" ? "var(--color-warning)" :
    $tone === "empty" ? "var(--color-danger)" : "var(--color-success)"};
  background: ${({ $tone }) =>
    $tone === "low" ? "var(--color-warning-soft)" :
    $tone === "empty" ? "var(--color-danger-soft)" : "var(--color-success-soft)"};

  svg { width: 23px; height: 23px; }

  @media (max-width: 600px) {
    width: 35px;
    height: 35px;
    flex-basis: 35px;
    svg { width: 19px; height: 19px; }
  }
`;

const KpiInfo = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;

  span {
    color: var(--color-text-secondary);
    font-size: 11px;
    font-weight: 650;
    line-height: 1.3;
  }

  strong {
    color: var(--color-text);
    font-family: var(--font-family-heading);
    font-size: clamp(1.25rem, 1.8vw, 1.65rem);
    font-weight: 850;
    line-height: 1.1;
  }
`;

const Products = () => {
  const [showActive, setShowActive] = useState(true);
  const products = useSelector((state: RootState) => state.products.products);

  const activeProducts = useMemo(
    () => products.filter((product) => product.status === true),
    [products],
  );
  const availableCount = useMemo(
    () => activeProducts.filter((product) => Number(product.quantity) > 5).length,
    [activeProducts],
  );
  const lowStockCount = useMemo(
    () => activeProducts.filter((product) => Number(product.quantity) > 0 && Number(product.quantity) <= 5).length,
    [activeProducts],
  );
  const noStockCount = useMemo(
    () => activeProducts.filter((product) => Number(product.quantity) <= 0).length,
    [activeProducts],
  );

  return (
    <ContainerPage>
      <PageHeader
        title="Productos"
        description="Administrá tu catálogo, precios y disponibilidad."
      />

      <ProductsKpiGrid aria-label="Resumen del catálogo">
        <KpiCard $tone="total">
          <KpiIcon $tone="total"><PackageIcon /></KpiIcon>
          <KpiInfo><strong>{activeProducts.length}</strong><span>Productos en catálogo</span></KpiInfo>
        </KpiCard>
        <KpiCard $tone="available">
          <KpiIcon $tone="available"><CheckCircleIcon /></KpiIcon>
          <KpiInfo><strong>{availableCount}</strong><span>Disponibles</span></KpiInfo>
        </KpiCard>
        <KpiCard $tone="low">
          <KpiIcon $tone="low"><WarningCircleIcon /></KpiIcon>
          <KpiInfo><strong>{lowStockCount}</strong><span>Stock bajo</span></KpiInfo>
        </KpiCard>
        <KpiCard $tone="empty">
          <KpiIcon $tone="empty"><XCircleIcon /></KpiIcon>
          <KpiInfo><strong>{noStockCount}</strong><span>Sin stock</span></KpiInfo>
        </KpiCard>
      </ProductsKpiGrid>

      <ManageProducts showActive={showActive} setShowActive={setShowActive} />
    </ContainerPage>
  );
};

export default Products;
