import PageHeader from "../../components/PageHeaders/PageHeaders.tsx";
import ManageGarnishes from "../../components/ManageGarnishes/ManageGarnishes.tsx";
import { ContainerPage } from "../PageStyles.ts";

const Garnishes = () => (
  <ContainerPage>
    <PageHeader title="Guarniciones" description="Administrá las guarniciones disponibles para acompañar productos y pedidos." />
    <ManageGarnishes />
  </ContainerPage>
);

export default Garnishes;
