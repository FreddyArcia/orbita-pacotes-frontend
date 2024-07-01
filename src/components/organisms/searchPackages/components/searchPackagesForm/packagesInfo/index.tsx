import { CustomDayClassNameItem as DayClass } from "@/components/molecules";
import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import {
  Continent,
  FormDataToSeach,
} from "@/api/packages/filterAndSearch/type";
import useProcessContinents from "../hooks/useProcessContinents";
import { calculateMissingDays } from "../lib/calculateMissingDays";
import {
  DestinationFieldMolecule,
  DistributionFieldMolecule,
  ExitPointFieldMolecule,
  NightsFieldMolecule,
  PackagesFieldMolecule,
  StartingDayFieldMolecule,
} from "./fields";
import "./style.css";
import { DataTofieldsIt, StartingDayData as DayData } from "./type";
import { handleDataToSearsh } from "./lib/handleDataToSearsh";
import { GridAtom, TitleAtom } from "@/components/atoms";

interface PackagesInfoModuleProps {
  cleanValue?: boolean;
  error?: boolean;
  setFieldsData: React.Dispatch<React.SetStateAction<FormDataToSeach | null>>;
  destinyPackData: Array<Continent>;
  formData: FormDataToSeach | null;
}

export const PackagesInfoModule = ({
  formData,
  setFieldsData,
  error,
  destinyPackData,
}: PackagesInfoModuleProps) => {
  const [mergedData, loading] = useProcessContinents(destinyPackData);
  const [dataToFields, setDataToFields] = useState<DataTofieldsIt | null>(null);
  const [dataMissingDays, setDataMissingDays] = useState<DayClass[]>([]);
  const [dataToStartingDay, setDataToStartingDay] = useState<DayData[] | null>(
    null
  );
  const [exitPointData, setExitPointData] = useState<DayData | null>(null);
  
  useEffect(() => {
    if (dataToFields)
      console.log("[dataToFields]", dataToFields, exitPointData);
  }, [dataToFields, exitPointData]);

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <GridAtom direction="row" gap={6}>
      <GridAtom xs={12}>
        <TitleAtom type="h2">Pacotes</TitleAtom>
      </GridAtom>
      <GridAtom direction="row" gap={2}>
        <DestinationFieldMolecule
          onCallBack={(data) =>
            setDataToFields({ ...dataToFields, dataDestiny: data })
          }
          error={error!}
          value={dataToFields?.dataDestiny!}
          fullValue={mergedData}
        />
        <PackagesFieldMolecule
          packages={dataToFields?.dataDestiny?.packages!}
          setDataToFields={setDataToFields}
          onCallBack={(data) => handleDataToSearsh(setFieldsData, data, "PACK")}
        />
        <ExitPointFieldMolecule
          dataToExitPoint={dataToFields?.dataToExitPoint!}
          packForm={dataToFields?.dataPack!}
          setDataStartingDay={setDataToStartingDay}
          calculateMissingDays={calculateMissingDays}
          setMissingDays={setDataMissingDays}
          onCallBack={(data) => {
            if (!data) {
              setExitPointData(null);
            } else {
              setExitPointData(data);
              handleDataToSearsh(setFieldsData, data, "EXPO");
            }
          }}
        />
        <StartingDayFieldMolecule
          disabled={!exitPointData}
          startingDay={dataToStartingDay!}
          missingDays={dataMissingDays}
          onCallBack={(data) => handleDataToSearsh(setFieldsData, data, "STDA")}
        />
        <NightsFieldMolecule
          disabled={!exitPointData}
          dataToNights={dataToFields?.dataToNights!}
          onCallBack={(data) => handleDataToSearsh(setFieldsData, data, "NIGH")}
        />
        <DistributionFieldMolecule
          disabled={!exitPointData}
          formData={formData}
          dataToDistri={dataToFields?.dataPack?.distributions!}
          onCallBack={(data, index) =>
            handleDataToSearsh(setFieldsData, data, "DIST", index)
          }
        />
      </GridAtom>
    </GridAtom>
  );
};

export default PackagesInfoModule;
