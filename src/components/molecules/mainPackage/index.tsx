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
  onEstimatorCallBack,
  allServicesInclided,
  request_uuid,
  loading,
}: MainPackageMoleculeProps) => {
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
        loading={loading}
        request_uuid={packData.uuid_id ?? request_uuid}
        data={packData}
        step={step}
        onCallBack={onCallBack}
        setStartListValue={setStartListValue}
        onEstimatorCallBack={onEstimatorCallBack}
        allServicesInclided={allServicesInclided}
      />
    </GridAtom>
  );
};
export default MainPackageMolecule;
