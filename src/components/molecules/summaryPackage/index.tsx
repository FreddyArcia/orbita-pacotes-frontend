import { CardAtom, DividingLineAtom, GridAtom } from "../../atoms";

import { FlightInfo, HotelInfo, ServiceInfo } from "./rendering";

import "./style.css";
import { PriceInfo } from "../packagePrice";
import { CircularProgress } from "@mui/material";
import { PackageDataIt } from "@/api/packages/type";

export const SummaryPackage = ({
  data,
  step,
  onCallBack,
  setStartListValue,
  allServicesInclided,
  sectionPriceNode
}: {
  data: PackageDataIt;
  step: number;
  onCallBack: (step: number) => void;
  setStartListValue?: React.Dispatch<React.SetStateAction<number>>;
  allServicesInclided?: boolean;
  sectionPriceNode?: React.ReactNode
}) => {
  if (!data) {
    return (
      <GridAtom justifyContent="center" alignItems="center">
        <CircularProgress />
      </GridAtom>
    );
  }

  return (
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
            <HotelInfo
              hotel_stays={data?.package_hotel.hotel_stays}
              onCallBack={setStartListValue}
            />
          </GridAtom>

          <DividingLineAtom />

          <GridAtom style={{ flex: 2, minWidth: 280 }} p={2} p_sm={3} p_xs={1}>
            <FlightInfo
              package_flight={data?.package_flight}
              onCallBack={setStartListValue}
            />
          </GridAtom>

          <DividingLineAtom />

          <GridAtom
            style={{ flex: 1, minWidth: 250, maxWidth: 250 }}
            p={2}
            p_sm={3}
            p_xs={1}
          >
            <ServiceInfo
              package_services={data?.package_services}
              allServicesInclided={allServicesInclided!}
              onCallBack={setStartListValue}
            />
          </GridAtom>

          <DividingLineAtom className="" />

          <GridAtom
            style={{ flex: 1, minWidth: 220, maxWidth: 250 }}
            p={2}
            p_sm={3}
            p_xs={1}
          >
            {sectionPriceNode ?? <PriceInfo step={step} onCallBack={onCallBack} />}
          </GridAtom>
        </GridAtom>
      </CardAtom>
    </GridAtom>
  );
};
export default SummaryPackage;
