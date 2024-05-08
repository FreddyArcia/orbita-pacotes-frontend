import { useAtom } from "jotai";
import { CardAtom, DividingLineAtom, GridAtom, TitleAtom } from "../../atoms";

import { FlightInfo, HotelInfo, PriceInfo, ServiceInfo } from "./rendering";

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
            p_xs={1}
          >
            <GridAtom
              style={{ flex: 1, minWidth: 200, maxWidth: 320 }}
              p={2}
              p_xs={1}
            >
              <HotelInfo hotel_stays={packData.package_hotel.hotel_stays} />
            </GridAtom>

            <DividingLineAtom />

            <GridAtom style={{ flex: 2, minWidth: 200 }} p={2} p_xs={1}>
              <FlightInfo package_flight={packData.package_flight} />
            </GridAtom>

            <DividingLineAtom />

            <GridAtom
              style={{ flex: 1, minWidth: 200, maxWidth: 250 }}
              p={2}
              p_xs={1}
            >
              <ServiceInfo package_services={packData.package_services} />
            </GridAtom>

            <DividingLineAtom className="" />

            <GridAtom
              style={{ flex: 1, minWidth: 200, maxWidth: 250 }}
              p={2}
              p_xs={1}
            >
              <PriceInfo />
            </GridAtom>
          </GridAtom>
        </CardAtom>
      </GridAtom>
    </GridAtom>
  );
};
export default MainPackageMolecule;
