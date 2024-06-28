import {
  CardAtom,
  ContainerAtom,
  DividingLineAtom,
  GridAtom,
  TitleAtom,
} from "@/components/atoms";
import Button from "@/components/atoms/button";
import {
  FlightsInfo,
  HotelInfo,
  PriceInfo,
  ServicesInfo,
} from "@/components/molecules/checkOutSideBar/components";
import PdfGenerator from "../pdfGenerator";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { navigateTo } from "@/utils";

export const PackageSalesReceiptOrganism = () => {
  const [packData] = useAtom(packDataStore);
  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8} alignItems="center">
        <GridAtom gap={1} alignItems="center">
          <TitleAtom
            type="h1"
            style={{ fontSize: 36, textAlign: "center", width: "100%" }}
          >
            Reserva efetuada com sucesso!
          </TitleAtom>
          <GridAtom direction="row" gap={1} style={{ width: "initial" }}>
            <PdfGenerator
              data={packData}
              salesData={{ refCode: 123, bookingCode: 456789 }}
              btnLabel="Descarregar PDF"
              type="PackgeDetails"
            />
            <Button
              onClick={() => {
                navigateTo("/custom-package");
              }}
              variant="outlined"
              className="linkStyle"
            >
              Fazer nova pesquisa
            </Button>
          </GridAtom>
        </GridAtom>
        <CardAtom type="outlined">
          <GridAtom p={3} p_md={6} p_sm={4} gap={2}>
            <PriceInfo />

            <GridAtom gap={2}>
              <TitleAtom type="span">
                <strong>Código de Reserva:</strong> 986234613
              </TitleAtom>
              <TitleAtom type="span">
                <strong>Código de Referência DataSync:</strong> 2909924
              </TitleAtom>
            </GridAtom>

            <DividingLineAtom orientation="h" />
            <HotelInfo hotelTitleStyle="transparent" />

            <DividingLineAtom orientation="h" />
            <FlightsInfo row />

            <DividingLineAtom orientation="h" />
            <ServicesInfo row />
          </GridAtom>
        </CardAtom>
      </GridAtom>
    </ContainerAtom>
  );
};
