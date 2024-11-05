import { GridAtom, LabelAtom } from "@/components/atoms";
import InputDate from "@/components/atoms/inputDate";
import { CustomDayClassNameItem, DayValue } from "@/components/molecules";
import { StartingDayData } from "../../type";

interface StartingDayFieldProps {
  startingDay?: Array<StartingDayData>;
  missingDays?: CustomDayClassNameItem[];
  onCallBack: (data: StartingDayData) => void;
  disabled: boolean;
}
export const StartingDayFieldMolecule = ({
  startingDay,
  missingDays,
  onCallBack,
  disabled,
}: StartingDayFieldProps) => {
  const handleStartingDay = (data: DayValue) => {
    // console.log("handleStartingDay data", data);
    const baseData = {
      year: data?.year,
      month: data?.month,
      day: data?.day,
      className: "PossibleDay",
      provider: "",
      uuid: "",
    };
    const newData = !startingDay
      ? (baseData as StartingDayData)
      : startingDay?.find((item) => {
          if (
            item.year === data?.year &&
            item.month === data?.month &&
            item.day === data?.day
          ) {
            return item;
          }
        });
    // console.log("handleStartingDay newData", newData);

    onCallBack(newData!);
  };
  const getCurrentDate = (): StartingDayData[] => {
    const today = new Date();
    return [
      {
        className: "PossibleDay",
        origin: "",
        provider: "",
        uuid: "",
        year: today.getFullYear(),
        month: today.getMonth() + 1,
        day: today.getDate(),
      },
    ];
  };
  return (
    <GridAtom style={{ flex: 1, minWidth: 200 }}>
      <LabelAtom
        htmlFor="starting_day_input"
        important={true}
        disabled={disabled}
      >
        Data de Partida
      </LabelAtom>
      {startingDay && missingDays ? (
        <InputDate
          id="starting_day_input"
          minimumDate={startingDay[0]}
          maximumDate={startingDay[startingDay.length - 1]}
          disabled={disabled}
          defaultValue={startingDay[0]}
          disabledDays={missingDays}
          customDaysClassName={startingDay}
          onChangeCallback={handleStartingDay}
        />
      ) : (
        <GridAtom style={{ border: "1ps solid" }}>
          <InputDate
            id="starting_day_input"
            minimumDate={"today"}
            disabled={disabled}
            customDaysClassName={getCurrentDate()}
            onChangeCallback={handleStartingDay}
          />
        </GridAtom>
      )}
    </GridAtom>
  );
};
