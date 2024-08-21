import { useAtom } from "jotai";
import { GridAtom, TitleAtom } from "../../atoms";

import "./style.css";
import { packDataStore } from "@/store/packages/packDataAtom";
import { CircularProgress } from "@mui/material";
import SummaryPackage from "../summaryPackage";

export const MainPackageMolecule = ({
  step,
  onCallBack,
  setStartListValue,
  allServicesInclided,
}: {
  step: number;
  onCallBack: (step: number) => void;
  setStartListValue: React.Dispatch<React.SetStateAction<number>>;
  allServicesInclided?: boolean;
}) => {
  const [packData] = useAtom(packDataStore);

  if (!packData) {
    return (
      <GridAtom justifyContent="center" alignItems="center">
        <CircularProgress />
      </GridAtom>
    );
  }

  return (
    <GridAtom gap={3} direction="row">
      {step === 1 && <TitleAtom type="h2">Pacote Recomendado</TitleAtom>}
      <SummaryPackage
        data={packData}
        step={step}
        onCallBack={onCallBack}
        setStartListValue={setStartListValue}
        allServicesInclided={allServicesInclided}
      />
    </GridAtom>
  );
};
export default MainPackageMolecule;
