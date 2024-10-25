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
import { bookingDataStore } from "@/store/packages/booking";

export const PackageSalesReceiptOrganism = () => {
  const [packData] = useAtom(packDataStore);
  const [bookingData] = useAtom(bookingDataStore);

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
          <GridAtom direction="row" gap={3} style={{ width: "initial" }}>
            {bookingData && (
              <PdfGenerator
                data={packData}
                salesData={{
                  refCode: bookingData.provider_token,
                  bookingCode: bookingData.datasync_token,
                }}
                btnLabel="Descarregar PDF"
                type="PackgeDetails"
              />
            )}
            <Button
              onClick={() => {
                navigateTo("/");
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

            {bookingData && (
              <GridAtom gap={2}>
                <TitleAtom type="span">
                  <strong>Código de Reserva:</strong>{" "}
                  {bookingData.provider_token}
                </TitleAtom>
                <TitleAtom type="span">
                  <strong>Código de Referência DataSync:</strong>{" "}
                  {bookingData.datasync_token}
                </TitleAtom>
              </GridAtom>
            )}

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
