import {
  GridAtom,
  ContainerAtom,
  TitleAtom,
  ButtonAtom,
} from "../../atoms";
import { MainPackageMolecule } from "../../molecules";
import { CircularProgress } from "@mui/material";
import { useAtom } from "jotai";
import { packDataStore } from "../../../store/packages/packDataAtom";
import { delay, navigateTo } from "@/utils";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import { useEffect } from "react";
import { PackPriceDetail } from "./components/packPriceDetail";
import { PackHotelDetail } from "./components/packHotelDetail";
import { PackFlightDetail } from "./components/packFlightDetail";

export const PackageDetailsOrganisms = () => {
  const [packData] = useAtom(packDataStore);

  const HandleGoBack = () => {
    return (
      <ButtonAtom
        style={{ padding: 0, border: "none", minWidth: 0, color: "#171F23" }}
        variant="outlined"
        className="linkStyle"
        onClick={() => navigateTo("/custom-package")}
      >
        <ArrowBackRoundedIcon />
      </ButtonAtom>
    );
  };

  useEffect(()=>{
    if(!packData) {
      delay(1000)
      navigateTo("/custom-package")
    }
  },[packData])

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
        <GridAtom gap={2}>
          <MainPackageMolecule
            step={2} 
            allServicesInclided
            onCallBack={() => console.log("[packData]", packData)}
            setStartListValue={(n) => {
              console.log("[packData]", n)
            }}
          />

          <PackPriceDetail />

          <PackHotelDetail /> 

          <PackFlightDetail /> 
        </GridAtom>
      </GridAtom>
    </ContainerAtom>
  );
};

export default PackageDetailsOrganisms;
