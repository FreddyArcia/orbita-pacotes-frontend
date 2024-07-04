import { GridAtom, ContainerAtom, TitleAtom } from "../../atoms";
import { MainPackageMolecule } from "../../molecules";
import { CircularProgress } from "@mui/material";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { delay, navigateTo } from "@/utils";
import { useEffect } from "react";
import { PackPriceDetail } from "./components/packPriceDetail";
import { PackHotelDetail } from "./components/packHotelDetail";
import { PackFlightDetail } from "./components/packFlightDetail";
import { PackServicesDetail } from "./components/packServicesDetail";
import { ActionsModule } from "./components/ActionsModule";
import "./style.css";
import { IconGoBack } from "@/components/atoms/iconGoBack";
import { useCourier } from "@/lib/CourierContext";

export const PackageDetailsOrganisms = () => {
  const [packData] = useAtom(packDataStore);
  const { setCourier } = useCourier();

  useEffect(() => {
    if (!packData) {
      delay(1000);
      navigateTo("/custom-package");
    }
  }, [packData]);

  const handleGoTocheckOut = () => {
    setCourier({
      type: "loading",
      isOpen: true,
    });
    const preData = {
      uuid_id: packData.uuid_id,
      package_hotel: packData.package_hotel,
      package_flight: packData.package_flight,
      package_services: packData.package_services,
    }
    console.log("[PREV] [PreBooking]", preData);
    //navigateTo("/check_out")
  };

  if (!packData) {
    return (
      <GridAtom justifyContent="center" alignItems="center">
        <CircularProgress />
      </GridAtom>
    );
  }

  return (
    <ContainerAtom>
      <GridAtom gap={6} p={2} p_xs={1}>
        <GridAtom>
          <TitleAtom startIcon={<IconGoBack url="/custom-package" />} type="h1">
            Detalhes de pacote
          </TitleAtom>
        </GridAtom>
        <GridAtom gap={6}>
          <MainPackageMolecule
            step={2}
            allServicesInclided
            onCallBack={handleGoTocheckOut}
            setStartListValue={() => {
              navigateTo("/custom-package");
            }}
          />

          <PackPriceDetail />
          <PackHotelDetail />
          <PackFlightDetail />
          <PackServicesDetail />

          <ActionsModule onCallBack={handleGoTocheckOut} />
        </GridAtom>
      </GridAtom>
    </ContainerAtom>
  );
};

export default PackageDetailsOrganisms;
