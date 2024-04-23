import { useAtom } from "jotai";
import { CardAtom, DividingLineAtom, GridAtom, TitleAtom } from "../../atoms";

import {
  FlightInfo,
  HotelInfo,
  PriceInfo,
  ServiceInfo,
} from "./rendering";

import "./style.css";
import { packDataStore } from "@/store/packages/packDataAtom";


export const MainPackageMolecule = () => {
  const [packData] = useAtom(packDataStore);

  return (
    <GridAtom gap={3} direction="row">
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
            <GridAtom style={{ flex: 1.3, minWidth: 150  }} p={2}>
              <HotelInfo hotel_stays={packData.package_hotel.hotel_stays} />
            </GridAtom>

            <DividingLineAtom />

            <GridAtom style={{ flex: 2, minWidth: 150 }} p={2}>
              <FlightInfo package_flight={packData.package_flight} />
            </GridAtom>

            <DividingLineAtom />

            <GridAtom style={{ flex: 1, minWidth: 150  }} p={2}>
              <ServiceInfo package_services={packData.package_services} />
            </GridAtom>

            <DividingLineAtom />

            <GridAtom style={{ flex: 0.8 }} p={2}>
              <PriceInfo />
            </GridAtom>
          </GridAtom>
        </CardAtom>
      </GridAtom>
    </GridAtom>
  );
};
export default MainPackageMolecule;
