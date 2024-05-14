import { GridAtom, LabelAtom } from "@/components/atoms";
import InputDate from "@/components/atoms/inputDate";
import { CustomDayClassNameItem, DayValue } from "@/components/molecules";
import { StartingDayData } from "../../type";

interface StartingDayFieldProps {
  startingDay?: Array<StartingDayData>;
  missingDays?: CustomDayClassNameItem[];
  onCallBack: (data: StartingDayData) => void;
}
export const StartingDayFieldMolecule = ({
  startingDay,
  missingDays,
  onCallBack,
}: StartingDayFieldProps) => {
  const handleStartingDay = (data: DayValue) => {
    const newData = startingDay?.find((item) => {
      if (
        item.year === data?.year &&
        item.month === data?.month &&
        item.day === data?.day
      ) {
        return item;
      }
    });
    onCallBack(newData!);
  };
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
          onChangeCallback={handleStartingDay}
        />
      ) : (
        <InputDate disabled={true} onChangeCallback={() => {}} />
      )}
    </GridAtom>
  );
};
