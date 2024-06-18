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
import { HandleGoBack } from "./components/handleGoBack";
import './style.css'

export const PackageDetailsOrganisms = () => {
  const [packData] = useAtom(packDataStore);

  useEffect(() => {
    if (!packData) {
      delay(1000);
      navigateTo("/custom-package");
    }
  }, [packData]);

  const handleOnCallBack = (action: string) => {
    if (action === "cotinue") {
    } else if (action === "generate_pdf") {
    }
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
          <TitleAtom startIcon={<HandleGoBack />} type="h1">
            Detalhes de pacote
          </TitleAtom>
        </GridAtom>
        <GridAtom gap={6}>
          <MainPackageMolecule
            step={2}
            allServicesInclided
            onCallBack={() => console.log("[packData]", packData)}
            setStartListValue={() => {
              navigateTo("/custom-package");
            }}
          />

          <PackPriceDetail />
          <PackHotelDetail />
          <PackFlightDetail />
          <PackServicesDetail />
          
          <ActionsModule onCallBack={handleOnCallBack} />
        </GridAtom>
      </GridAtom>
    </ContainerAtom>
  );
};

export default PackageDetailsOrganisms;
