import { useLocation } from "react-router-dom";
import { useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import type { IOrder } from "../../interfaces/Order.ts";
import PageHeader from "../../components/PageHeaders/PageHeaders.tsx";
import ModalOrderCreate from "../../components/Modals/ModalOrder/ModalOrderCreate.tsx";
import { NewOrderPageContent, NewOrderPageLayout } from "./NewOrderPageStyles.ts";

interface NewOrderPageProps {
  parentOrder?: IOrder | null;
}

const NewOrderPage = ({ parentOrder = null }: NewOrderPageProps) => {
  const location = useLocation();
  const routeParentOrder = (location.state as { parentOrder?: IOrder } | null)
    ?.parentOrder;
  const effectiveParentOrder = parentOrder ?? routeParentOrder ?? null;
  const pageLayoutRef = useRef<HTMLElement | null>(null);
  const pageHeaderRef = useRef<HTMLDivElement | null>(null);
  const [summaryTop, setSummaryTop] = useState(0);

  useLayoutEffect(() => {
    const layout = pageLayoutRef.current;
    const header = pageHeaderRef.current;
    if (!layout || !header) return;

    const updateSummaryPosition = () => {
      // El encabezado participa del scroll de la página. Mientras está visible,
      // la comanda comienza debajo de él; cuando sale del viewport, la comanda
      // sube hasta el margen superior y aprovecha el resto de la altura.
      const headerBottom = header.getBoundingClientRect().bottom;
      const top = Math.max(12, Math.ceil(headerBottom + 14));
      setSummaryTop((current) => (current === top ? current : top));
    };

    updateSummaryPosition();

    const resizeObserver = new ResizeObserver(updateSummaryPosition);
    resizeObserver.observe(header);
    resizeObserver.observe(layout);

    // NewOrderPageLayout es el contenedor que desplaza el catálogo en escritorio
    // y también puede desplazarse en tamaños menores. Se escucha además window
    // para cubrir cambios de viewport y cualquier scroll del documento.
    layout.addEventListener("scroll", updateSummaryPosition, { passive: true });
    window.addEventListener("scroll", updateSummaryPosition, { passive: true });
    window.addEventListener("resize", updateSummaryPosition);

    return () => {
      resizeObserver.disconnect();
      layout.removeEventListener("scroll", updateSummaryPosition);
      window.removeEventListener("scroll", updateSummaryPosition);
      window.removeEventListener("resize", updateSummaryPosition);
    };
  }, []);

  const layoutStyle = {
    "--order-summary-top": `${summaryTop}px`,
  } as CSSProperties;

  return (
    <NewOrderPageLayout ref={pageLayoutRef} style={layoutStyle}>
      <div ref={pageHeaderRef} style={{ width: "100%", flex: "0 0 auto" }}>
        <PageHeader
          title={
            effectiveParentOrder
              ? `Adicional de comanda #${effectiveParentOrder.order_number}`
              : "Nueva comanda"
          }
          description=""
        />
      </div>
      <NewOrderPageContent>
        <ModalOrderCreate parentOrder={effectiveParentOrder} />
      </NewOrderPageContent>
    </NewOrderPageLayout>
  );
};

export default NewOrderPage;
