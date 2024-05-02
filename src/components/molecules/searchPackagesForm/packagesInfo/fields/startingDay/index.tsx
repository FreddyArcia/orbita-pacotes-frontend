import { GridAtom, LabelAtom } from "@/components/atoms";
import InputDate from "@/components/atoms/inputDate";
import { CustomDayClassNameItem, DayValue } from "@/components/molecules";

interface StartingDayFieldProps {
  startingDay: CustomDayClassNameItem[];
  missingDays: CustomDayClassNameItem[];
  onCallBack: (data: DayValue) => void;
}
export const StartingDayFieldMolecule = ({
  startingDay,
  missingDays,
  onCallBack,
}: StartingDayFieldProps) => {
  return (
    <GridAtom style={{ flex: 1, minWidth: 200 }}>
      <LabelAtom
        htmlFor="starting_day_input"
        important={true}
        disabled={!startingDay}
      >
        Data de Partida
      </LabelAtom>
      {startingDay && missingDays ? (
        <InputDate
          id="starting_day_input"
          minimumDate={startingDay[0]}
          maximumDate={startingDay[startingDay.length - 1]}
          disabled={!startingDay}
          defaultValue={startingDay[0]}
          disabledDays={missingDays}
          customDaysClassName={startingDay}
          onChangeCallback={onCallBack}
        />
      ) : (
        <InputDate disabled={true} onChangeCallback={() => {}} />
      )}
    </GridAtom>
  );
};
