import {
  ButtonAtom,
  CardAtom,
  DividingLineAtom,
  GridAtom,
  IconTextAtom,
  TitleAtom,
} from "../../atoms";

import { FlightInfo, HotelInfo } from "./rendering";
import testData from "./data/test.json";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import "./style.css";

export const ResultSummaryCardMolecule = () => {
  return (
    <GridAtom gap={3} direction="row" style={{ padding: "0 0 64px 0" }}>
      <TitleAtom type="h2">Recomendações por Operador</TitleAtom>
      <GridAtom direction="row" gap={2}>
        <CardAtom>
          <GridAtom
            direction="row"
            justifyContent="space-between"
            alignItems="stretch"
            gap={1}
            p={0}
          >
            <GridAtom style={{ flex: 1.3 }} p={2}>
              <HotelInfo hotels_data={testData.hotel_info} />
            </GridAtom>
            <DividingLineAtom />
            <GridAtom style={{ flex: 2 }} p={2}>
              <FlightInfo {...testData.flight_info} />
            </GridAtom>
            <DividingLineAtom />
            <GridAtom style={{ flex: 0.9 }} p={2}>
              <GridAtom gap={2}>
                <TitleAtom type="h2">Serviços Incluídos</TitleAtom>

                <GridAtom gap={1}>
                  <IconTextAtom icon={CheckRoundedIcon} label={"Transferências Aeroporto/Hotel Hotel/Aeroporto"} />
                  <IconTextAtom icon={CheckRoundedIcon} label={"Seguro de inclusão"} />
                </GridAtom>
              </GridAtom>
            </GridAtom>
            <DividingLineAtom />
            <GridAtom style={{ flex: 0.8 }} p={2}>
              <GridAtom gap={4}>
                <GridAtom gap={2}>
                  <TitleAtom type="h2">Preço</TitleAtom>
                  <TitleAtom type="span">827.92€ por pessoa</TitleAtom>
                  <GridAtom>
                    <TitleAtom type="h1" style={{ fontSize: 32 }}>
                      4139.61 €
                    </TitleAtom>
                    <TitleAtom
                      type="span"
                      style={{
                        fontSize: 12,
                        fontStyle: "italic",
                        color: "#78858C",
                      }}
                    >
                      <em>IVA incluído</em>
                    </TitleAtom>
                    <TitleAtom
                      type="span"
                      style={{
                        fontSize: 12,
                        fontStyle: "italic",
                        color: "#78858C",
                      }}
                    >
                      Suplementos Aéreos Incluídos
                    </TitleAtom>
                  </GridAtom>
                </GridAtom>

                <ButtonAtom
                  style={{ width: "100%" }}
                  onClick={() => {
                    console.log("\n[ Reservar ]\n");
                  }}
                >
                  Reservar
                </ButtonAtom>
              </GridAtom>
            </GridAtom>
          </GridAtom>
        </CardAtom>
      </GridAtom>
    </GridAtom>
  );
};
export default ResultSummaryCardMolecule;
