import { CardAtom, DividingLineAtom, GridAtom } from "../../atoms";

import { FlightInfo, HotelInfo, ServiceInfo } from "./rendering";

import { PriceInfo } from "../packagePrice";
import { CircularProgress } from "@mui/material";
import { SummaryPackageProps } from "./type";
import "./style.css";
import useWindowSize from "@/hooks/useWindowSize";

export const SummaryPackage = ({
  data,
  step,
  onCallBack,
  onEstimatorCallBack,
  setStartListValue,
  allServicesInclided,
  sectionPriceNode,
  isSelected,
  request_uuid,
  loading,
  provider,
}: SummaryPackageProps) => {
  const { width } = useWindowSize();

  if (!data) {
    return (
      <GridAtom justifyContent="center" alignItems="center">
        <CircularProgress />
      </GridAtom>
    );
  }

  return (
    <GridAtom direction="row" gap={2}>
      <CardAtom className={isSelected ? "CardIsSelected" : ""}>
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
              provider={provider}
              hotel_stays={data?.package_hotel.hotel_stays}
              onCallBack={step !== 3 ? setStartListValue : undefined}
            />
          </GridAtom>

          <DividingLineAtom />

          <GridAtom style={{ flex: 2, minWidth: 191 }} p={2} p_sm={3} p_xs={1}>
            <FlightInfo
              package_flight={data?.package_flight}
              onCallBack={step !== 3 ? setStartListValue : undefined}
            />
          </GridAtom>

          {width >= 830 && <DividingLineAtom />}

          {width >= 1224 && (
            <GridAtom
              style={{ flex: 1, minWidth: 250, maxWidth: 250 }}
              p={2}
              p_sm={3}
              p_xs={1}
            >
              <ServiceInfo
                package_services={data?.package_services}
                allServicesInclided={allServicesInclided!}
                onCallBack={step !== 3 ? setStartListValue : undefined}
              />
            </GridAtom>
          )}

          {width >= 1224 && <DividingLineAtom className="" />}

          <GridAtom
            style={{
              flex: 1,
              minWidth: 220,
              maxWidth: width >= 830 ? 250 : 830,
            }}
            p={2}
            p_sm={3}
            p_xs={1}
          >
            {sectionPriceNode ?? (
              <PriceInfo
                loading={loading}
                request_uuid={request_uuid}
                step={step}
                onCallBack={onCallBack}
                onEstimatorCallBack={onEstimatorCallBack}
              />
            )}
          </GridAtom>
        </GridAtom>
      </CardAtom>
    </GridAtom>
  );
};
export default SummaryPackage;
