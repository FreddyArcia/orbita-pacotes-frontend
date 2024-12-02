import { CustomDayClassNameItem as DayClass } from "@/components/molecules";
import { CircularProgress } from "@mui/material";
import { useState } from "react";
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
  setUpdatingData: React.Dispatch<React.SetStateAction<boolean>>;
}

const defaultData = {
  dataToExitPoint: null,
  dataToNights: null,
  dataDestiny: null,
  dataPack: null,
  dataSelected: null,
};

export const PackagesInfoModule = ({
  formData,
  setFieldsData,
  error,
  destinyPackData,
  setUpdatingData,
}: PackagesInfoModuleProps) => {
  const [mergedData, loading] = useProcessContinents(destinyPackData);
  const [dataToFields, setDataToFields] = useState<DataTofieldsIt | null>(null);
  const [dataMissingDays, setDataMissingDays] = useState<DayClass[]>([]);
  const [dataToStartingDay, setDataToStartingDay] = useState<DayData[] | null>(
    null
  );
  const [needCleanValue, setNeedCleanValue] = useState<boolean>(false);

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
          onCallBack={(data) => {
            setNeedCleanValue(true);
            setFieldsData(null);
            setDataToFields({ ...defaultData, dataDestiny: data });
          }}
          error={error!}
          value={dataToFields?.dataDestiny!}
          fullValue={mergedData}
        />

        <PackagesFieldMolecule
          packages={dataToFields?.dataDestiny?.packages!}
          setDataToFields={setDataToFields}
          onCallBack={(data) => {
            setNeedCleanValue(true);
            if (data) handleDataToSearsh(setFieldsData, data, "PACK");
          }}
        />

        <ExitPointFieldMolecule
          cleanValue={needCleanValue}
          dataToExitPoint={dataToFields?.dataToExitPoint!}
          packForm={dataToFields?.dataPack!}
          setDataStartingDay={setDataToStartingDay}
          calculateMissingDays={calculateMissingDays}
          setMissingDays={setDataMissingDays}
          onCallBack={(data) => {
            setNeedCleanValue(false);
            handleDataToSearsh(setFieldsData, data, "EXPO");
          }}
        />

        <StartingDayFieldMolecule
          disabled={!formData?.check_in_dates}
          startingDay={dataToStartingDay!}
          missingDays={dataMissingDays}
          onCallBack={(data) => {
            handleDataToSearsh(setFieldsData, data, "STDA");
          }}
        />
        <NightsFieldMolecule
          cleanValue={needCleanValue}
          disabled={!formData?.check_in_dates?.date}
          dataToNights={dataToFields?.dataToNights!}
          onCallBack={(data) => handleDataToSearsh(setFieldsData, data, "NIGH")}
        />
        <DistributionFieldMolecule
          setUpdatingData={setUpdatingData}
          cleanValue={needCleanValue}
          disabled={!formData?.package_details?.nights}
          formData={formData}
          dataToDistri={dataToFields?.dataPack?.distributions!}
          onCallBack={(data, index) => {
            handleDataToSearsh(setFieldsData, data, "DIST", index);
          }}
        />
      </GridAtom>
    </GridAtom>
  );
};

export default PackagesInfoModule;
