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

export const PackageDetailsOrganisms = () => {
  const [packData] = useAtom(packDataStore);

  useEffect(() => {
    if (!packData) {
      delay(1000);
      navigateTo("/custom-package");
    }
  }, [packData]);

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
          <TitleAtom startIcon={<IconGoBack url="/custom-package"/>} type="h1">
            Detalhes de pacote
          </TitleAtom>
        </GridAtom>
        <GridAtom gap={6}>
          <MainPackageMolecule
            step={2}
            allServicesInclided
            onCallBack={() => navigateTo("/check_out")}
            setStartListValue={() => {
              navigateTo("/custom-package");
            }}
          />

          <PackPriceDetail />
          <PackHotelDetail />
          <PackFlightDetail />
          <PackServicesDetail />

          <ActionsModule onCallBack={() => navigateTo("/check_out")} />
        </GridAtom>
      </GridAtom>
    </ContainerAtom>
  );
};

export default PackageDetailsOrganisms;
