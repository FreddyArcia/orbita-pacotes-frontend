import { CardAtom, DividingLineAtom, GridAtom, TitleAtom } from "../../atoms";

import { FlightInfo, HotelInfo, PriceInfo, ServiceInfo } from "./rendering";
import testData from "./data/test.json";
import "./style.css";

export const ResultSummaryCardMolecule = () => {
  return (
    <GridAtom gap={3} direction="row" style={{ padding: "0 0 64px 0" }}>
      <TitleAtom type="h2">Pacote Recomendado</TitleAtom>
      <GridAtom direction="row" gap={2}>
        <CardAtom>
          <GridAtom
            direction="row"
            justifyContent="space-between"
            alignItems="stretch"
            gap={1}
            p={2}
          >
            <GridAtom style={{ flex: 1.3 }} p={2}>
              <HotelInfo hotels_data={testData.hotel_info} />
            </GridAtom>

            <DividingLineAtom />

            <GridAtom style={{ flex: 2 }} p={2}>
              <FlightInfo {...testData.flight_info} />
            </GridAtom>

            <DividingLineAtom />

            <GridAtom style={{ flex: 1 }} p={2}>
              <ServiceInfo service_info={testData.service_info}/>
            </GridAtom>

            <DividingLineAtom />

            <GridAtom style={{ flex: 0.8 }} p={2}>
              <PriceInfo price_info={testData.price_info}/>
            </GridAtom>
          </GridAtom>
        </CardAtom>
      </GridAtom>
    </GridAtom>
  );
};
export default ResultSummaryCardMolecule;
