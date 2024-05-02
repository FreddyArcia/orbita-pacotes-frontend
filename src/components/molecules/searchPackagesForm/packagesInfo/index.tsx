import { GridAtom, OptionsSelectAtomIt, TitleAtom } from "../../../atoms";
import { CustomDayClassNameItem } from "../..";
import { CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import { FormDataAtom } from "@/store/packages/formDataAtom";
import {
  Continent,
  Destinations,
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

interface PackagesInfoModuleProps {
  cleanValue?: boolean;
  error?: boolean;
  setFieldsData?: any;
  fieldsData?: FormDataAtom;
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

export const PackagesInfoModule = ({
  error,
  destinyPackData,
}: PackagesInfoModuleProps) => {
  const [mergedData, loading] = useProcessContinents(destinyPackData);
  const [dataToFields, setDataToFields] = useState<DataTofieldsIt | null>(null);

  const [dataToStartingDay, setDataToStartingDay] = useState<
    CustomDayClassNameItem[] | null
  >(null);

  const [dataMissingDays, setDataMissingDays] = useState<
    CustomDayClassNameItem[]
  >([]);

  useEffect(() => {
    if (dataToFields) {
      console.log("[dataToFields]", dataToFields);
    }
  }, [dataToFields]);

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

        <PackagesFieldMolecule
          packages={dataToFields?.dataDestiny?.packages!}
          setDataToFields={setDataToFields}
        />

        <ExitPointFieldMolecule
          dataToExitPoint={dataToFields?.dataToExitPoint!}
          packForm={dataToFields?.dataPack!}
          setDataStartingDay={setDataToStartingDay}
          calculateMissingDays={calculateMissingDays}
          setMissingDays={setDataMissingDays}
        />

        <StartingDayFieldMolecule
          startingDay={dataToStartingDay!}
          missingDays={dataMissingDays}
          onCallBack={() => {}}
        />

        <NightsFieldMolecule dataToNights={dataToFields?.dataToNights!} />

        <DistributionFieldMolecule
          dataToDistri={dataToFields?.dataPack?.distributions!}
          onCallBack={(data) => console.log('DistributionFieldMolecule',data)}
        />
      </GridAtom>
    </GridAtom>
  );
};

export default PackagesInfoModule;
