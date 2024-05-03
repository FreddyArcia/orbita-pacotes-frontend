import { GridAtom, OptionsSelectAtomIt, TitleAtom } from "../../../atoms";
import { CustomDayClassNameItem, DayValue } from "../..";
import { CircularProgress } from "@mui/material";
import { useState } from "react";
import {
  Continent,
  Destinations,
  Distributions,
  ProductDetailsResponse,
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
import { OptionAuto } from "./fields/destination/components/autocomplete/AutocompleteAtom";

export interface FormData {}

interface PackagesInfoModuleProps {
  cleanValue?: boolean;
  error?: boolean;
  setFieldsData?: any;
  fieldsData?: FormData;
  destinyPackData: Array<Continent>;
}

type DataSelected = {
  check_in_dates?: { uuid_id: string };
  distributions?: Array<{
    adults: number;
    children: number;
    children_age: Array<number>;
    uuid_id: string;
  }>;
  package_details?: {
    nights?: Array<number>;
    uuid_id?: string;
  };
};

export interface DataTofieldsIt {
  dataToExitPoint?: OptionsSelectAtomIt[] | null;
  dataToNights?: OptionsSelectAtomIt[] | null;
  dataDestiny?: Destinations | null;
  dataPack?: ProductDetailsResponse | null;
  dataSelected?: DataSelected;
}

type StartingDayData = CustomDayClassNameItem & { uuid: string };

type SwitchData =
  | Distributions
  | OptionAuto
  | StartingDayData
  | string
  | number
  | null;

export const PackagesInfoModule = ({
  error,
  destinyPackData,
}: PackagesInfoModuleProps) => {
  const [mergedData, loading] = useProcessContinents(destinyPackData);
  const [dataToFields, setDataToFields] = useState<DataTofieldsIt | null>(null);

  const [dataToStartingDay, setDataToStartingDay] = useState<StartingDayData[] | null>(
    null
  );

  const [dataMissingDays, setDataMissingDays] = useState<
    CustomDayClassNameItem[]
  >([]);

  const handleDataToSearsh = (data: SwitchData, field: string) => {
    switch (field) {
      case "PACK":
        const packData = data as OptionAuto;
        console.log("[PACK]", packData.uuid_id);
        break;
      case "STDA":
        const stdaData = data as StartingDayData;
        console.log("[STDA]", stdaData.uuid);
        break;
      case "NIGH":
        const nighData = data as number;
        console.log("[NIGH]", nighData);
        break;
      case "DIST":
        const distData = data as Distributions;
        console.log("[DIST]", distData.uuid_id);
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
        <ExitPointFieldMolecule
          dataToExitPoint={dataToFields?.dataToExitPoint!}
          packForm={dataToFields?.dataPack!}
          setDataStartingDay={setDataToStartingDay}
          calculateMissingDays={calculateMissingDays}
          setMissingDays={setDataMissingDays}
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
          dataToDistri={dataToFields?.dataPack?.distributions!}
          onCallBack={(data) => handleDataToSearsh(data, "DIST")}
        />
      </GridAtom>
    </GridAtom>
  );
};

export default PackagesInfoModule;
