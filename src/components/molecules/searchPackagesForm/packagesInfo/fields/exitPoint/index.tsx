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
interface ExitPointFieldProps {
  dataToExitPoint: OptionsSelectAtomIt[] | null;
  packForm: ProductDetailsResponse | null;
  onCallBack: (data: CustomDayClassNameItem & {uuid: string}) => void;
  setDataStartingDay: (
    value: React.SetStateAction<Array<CustomDayClassNameItem & { uuid: string }> | null>
  ) => void;
  setMissingDays: React.Dispatch<
    React.SetStateAction<CustomDayClassNameItem[]>
  >;
  calculateMissingDays(
    inputDays: CustomDayClassNameItem[],
    setMissingDays: any
  ): void;
}
export const ExitPointFieldMolecule = ({
  dataToExitPoint,
  packForm,
  onCallBack,
  setDataStartingDay,
  calculateMissingDays,
  setMissingDays,
}: ExitPointFieldProps) => {
  
  const handleExitPoint = (data: string, packForm: ProductDetailsResponse) => {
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
          uuid: item.uuid_id
        };
      });
    setDataStartingDay(newData);
    calculateMissingDays(newData, setMissingDays);
    console.log(newData[0])
    onCallBack(newData[0])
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
        disabled={!dataToExitPoint}
        id="exit_point"
        placeholder="Selecionar"
        options={dataToExitPoint ?? []}
        onChangeCallback={(data: string) => {
          handleExitPoint(data, packForm!);
        }}
      />
    </GridAtom>
  );
};
