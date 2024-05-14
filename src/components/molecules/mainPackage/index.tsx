import { useAtom } from "jotai";
import { CardAtom, DividingLineAtom, GridAtom, TitleAtom } from "../../atoms";

import { FlightInfo, HotelInfo, ServiceInfo } from "./rendering";

import "./style.css";
import { packDataStore } from "@/store/packages/packDataAtom";
import { PriceInfo } from "../packagePrice";


export const MainPackageMolecule = ({
  step,
  onCallBack,
  allServicesInclided
}: {
  step: number
  onCallBack: (step: number) => void;
  allServicesInclided?: boolean
}) => {
  const [packData] = useAtom(packDataStore);

  return (
    <GridAtom gap={3} direction="row">
      {step === 1 && <TitleAtom type="h2">Pacote Recomendado</TitleAtom>}
      <GridAtom direction="row" gap={2}>
        <CardAtom>
          <GridAtom
            direction="row"
            justifyContent="flex-start"
            alignItems="stretch"
            gap={1}
            p={2}
            p_sm={3}
            p_xs={1}
          >
            <GridAtom
              style={{ flex: 1, minWidth: 250, maxWidth: 320 }}
              p={2}
              p_sm={3}
              p_xs={1}
            >
              <HotelInfo hotel_stays={packData.package_hotel.hotel_stays} />
            </GridAtom>

            <DividingLineAtom />

            <GridAtom
              style={{ flex: 2, minWidth: 280 }}
              p={2}
              p_sm={3}
              p_xs={1}
            >
              <FlightInfo package_flight={packData.package_flight} />
            </GridAtom>

            <DividingLineAtom />

            <GridAtom
              style={{ flex: 1, minWidth: 250, maxWidth: 250 }}
              p={2}
              p_sm={3}
              p_xs={1}
            >
              <ServiceInfo package_services={packData.package_services} allServicesInclided={allServicesInclided!} />
            </GridAtom>

            <DividingLineAtom className="" />

            <GridAtom
              style={{ flex: 1, minWidth: 220, maxWidth: 250 }}
              p={2}
              p_sm={3}
              p_xs={1}
            >
              <PriceInfo step={step} onCallBack={onCallBack} />
            </GridAtom>
          </GridAtom>
        </CardAtom>
      </GridAtom>
    </GridAtom>
  );
};
export default MainPackageMolecule;
