import { CardAtom, DividingLineAtom, GridAtom, TitleAtom } from "../../atoms";
import { FullPackageData } from "../packageOptions/rendering";

import {
  FlightInfo,
  HotelInfo,
  PriceInfo,
  ServiceInfo,
} from "./rendering";

import "./style.css";

export interface MainPackageProps {
  data: FullPackageData;
}

export const MainPackageMolecule = ({ data }: MainPackageProps) => {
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
            <GridAtom style={{ flex: 1.3 }} p={2}>
              <HotelInfo hotel_stays={data.package_hotel.hotel_stays} />
            </GridAtom>

            <DividingLineAtom />

            <GridAtom style={{ flex: 2 }} p={2}>
              <FlightInfo package_flight={data.package_flight} />
            </GridAtom>

            <DividingLineAtom />

            <GridAtom style={{ flex: 1 }} p={2}>
              <ServiceInfo services_info={data.services_info} />
            </GridAtom>

            <DividingLineAtom />

            <GridAtom style={{ flex: 0.8 }} p={2}>
              <PriceInfo price_info={data.price_info} />
            </GridAtom>
          </GridAtom>
        </CardAtom>
      </GridAtom>
    </GridAtom>
  );
};
export default MainPackageMolecule;
