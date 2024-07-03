import {
  CheckInDates,
  ProductDetailsResponse,
} from "@/api/packages/filterAndSearch/type";
import {
  GridAtom,
  LabelAtom,
  OptionsSelectAtomIt,
  SelectAtom,
} from "@/components/atoms";
import { CustomDayClassNameItem } from "@/components/molecules";
import { clearStrings } from "@/utils";
import { StartingDayData } from "../../type";
import { useMemo } from "react";

interface ExitPointFieldProps {
  cleanValue: boolean;
  dataToExitPoint: OptionsSelectAtomIt[] | null;
  packForm: ProductDetailsResponse | null;
  onCallBack: (data: StartingDayData | null) => void;
  setDataStartingDay: (
    value: React.SetStateAction<Array<StartingDayData> | null>
  ) => void;
  setMissingDays: React.Dispatch<
    React.SetStateAction<CustomDayClassNameItem[]>
  >;
  calculateMissingDays(
    inputDays: CustomDayClassNameItem[] | null,
    setMissingDays: any
  ): void;
}

export const ExitPointFieldMolecule = ({
  cleanValue,
  dataToExitPoint,
  packForm,
  onCallBack,
  setDataStartingDay,
  calculateMissingDays,
  setMissingDays,
}: ExitPointFieldProps) => {

  const needCleanValue = useMemo<boolean>(()=>cleanValue, [cleanValue])

  const handleExitPoint = (data: string, packForm: ProductDetailsResponse) => {
    if (!data || data.length === 0) {
      onCallBack(null);
    } else {
      const newData = packForm.check_in_dates
        .filter((item: CheckInDates) => clearStrings(item.origin) === data)
        .map((item) => {
          const parts = item.date.split("-");
          const [year, month, day] = parts.map(Number);

          return {
            year,
            month,
            day,
            className: "PossibleDay",
            uuid: item.uuid_id,
            provider: packForm.package_details.provider,
            origin: item.origin,
          };
        });
      setDataStartingDay(newData[0].day ? newData : null);
      calculateMissingDays(newData[0].day ? newData : null, setMissingDays);

      onCallBack(newData[0]);
    }
  };

  return (
    <GridAtom style={{ flex: 1, minWidth: 200 }}>
      <LabelAtom
        htmlFor="exit_point"
        important={true}
        disabled={!dataToExitPoint}
      >
        Local de Partida
      </LabelAtom>
      <SelectAtom
        cleanValue={needCleanValue}
        variant="listStyle"
        disabled={!dataToExitPoint}
        id="exit_point"
        placeholder="Selecionar"
        options={dataToExitPoint ?? []}
        onChangeCallback={(data) => {
          handleExitPoint(data as string, packForm!);
        }}
      />
    </GridAtom>
  );
};
