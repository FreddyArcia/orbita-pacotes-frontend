import { GridAtom, TitleAtom } from "../../../atoms";
import { CustomDayClassNameItem as DayClass } from "../..";
import { CircularProgress } from "@mui/material";
import { useState } from "react";
import { Continent } from "@/api/packages/filterAndSearch/type";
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
import { OptionAuto } from "./fields/destination/components/autocomplete/AutocompleteAtom";
import {
  DataTofieldsIt,
  StartingDayData as DayData,
  DistributionsData,
  FormDataToSeach,
  SwitchData,
} from "./type";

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
  const [dataToStartingDay, setDataToStartingDay] = useState<DayData[] | null>(
    null
  );

  const [dataMissingDays, setDataMissingDays] = useState<DayClass[]>([]);

  const handleDataToSearsh = (
    data: SwitchData,
    field: string,
    index?: number
  ) => {
    switch (field) {
      case "PACK":
        const packData = data as OptionAuto;
        setFieldsData((prev: FormDataToSeach | null) => {
          return {
            ...prev!,
            package_details: {
              uuid_id: packData.uuid_id,
            },
          };
        });
        break;
      case "EXPO":
        const expoData = data as DayData;
        setFieldsData((prev: FormDataToSeach | null) => {
          return {
            ...prev!,
            check_in_dates: {
              ...prev!.check_in_dates,
              data: `${expoData.day}-${expoData.month}-${expoData.year}`,
              uuid_id: expoData?.uuid ?? "",
            },
          };
        });
        break;
      case "STDA":
        const stdaData = data as DayData;
        setFieldsData((prev: FormDataToSeach | null) => {
          return {
            ...prev!,
            check_in_dates: {
              ...prev!.check_in_dates,
              data: `${stdaData.day}-${stdaData.month}-${stdaData.year}`,
              uuid_id: stdaData?.uuid ?? "",
            },
          };
        });
        break;
      case "NIGH":
        const nighData = data as number;
        setFieldsData((prev: FormDataToSeach | null) => {
          return {
            ...prev!,
            package_details: {
              ...prev!.package_details,
              nights: [nighData],
            },
          };
        });
        break;
      case "DIST":
        const distData = data as DistributionsData | null;
        setFieldsData((prev: FormDataToSeach | null) => {
          if (!prev || !prev.distributions) {
            return { ...prev, distributions: [{ id: index!, ...distData }] };
          }
          if (distData === null) {
            const newDistributions = prev.distributions.filter(
              (d) => d.id !== index
            );
            return { ...prev, distributions: newDistributions };
          }
          const existingIndex = prev.distributions.findIndex(
            (d) => d.id === index
          );
          if (existingIndex !== -1) {
            const updatedDistributions = prev.distributions
              .slice(0, existingIndex)
              .concat([{ id: index!, ...distData }]);
            return { ...prev, distributions: updatedDistributions };
          }
          return {
            ...prev,
            distributions: [...prev.distributions, { id: index!, ...distData }],
          };
        });
        break;
    }
  };

  if (loading) {
    return (
      <GridAtom>
        <CircularProgress />
      </GridAtom>
    );
  }

  return (
    <GridAtom direction="row" gap={3}>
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
        {/* PACK */}
        <PackagesFieldMolecule
          packages={dataToFields?.dataDestiny?.packages!}
          setDataToFields={setDataToFields}
          onCallBack={(data) => handleDataToSearsh(data, "PACK")}
        />
        {/* EXPO */}
        <ExitPointFieldMolecule
          dataToExitPoint={dataToFields?.dataToExitPoint!}
          packForm={dataToFields?.dataPack!}
          setDataStartingDay={setDataToStartingDay}
          calculateMissingDays={calculateMissingDays}
          setMissingDays={setDataMissingDays}
          onCallBack={(data) => handleDataToSearsh(data, "EXPO")}
        />
        {/* STDA */}
        <StartingDayFieldMolecule
          startingDay={dataToStartingDay!}
          missingDays={dataMissingDays}
          onCallBack={(data) => handleDataToSearsh(data, "STDA")}
        />
        {/* NIGH */}
        <NightsFieldMolecule
          dataToNights={dataToFields?.dataToNights!}
          onCallBack={(data) => handleDataToSearsh(data, "NIGH")}
        />
        {/* DIST */}
        <DistributionFieldMolecule
          formData={formData}
          dataToDistri={dataToFields?.dataPack?.distributions!}
          onCallBack={(data, index) => handleDataToSearsh(data, "DIST", index)}
        />
      </GridAtom>
    </GridAtom>
  );
};

export default PackagesInfoModule;
