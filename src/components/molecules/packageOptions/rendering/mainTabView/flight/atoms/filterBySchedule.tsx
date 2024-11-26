import { PackageFlight } from "@/api/packages/type";
import { GridAtom, LabelAtom } from "@/components/atoms";
import { RangeScheduleAtom } from "@/components/atoms/range/schedule";
import { getScheduleRange } from "@/components/molecules/packageOptions/libs/getScheduleRange";

export const FilterBySchedule = ({
  originalData,
  onFilter,
}: {
  originalData: PackageFlight[];
  onFilter: (minTime: string, maxTime: string, type: "from" | "to") => void;
}) => {
  const scheduleRange = getScheduleRange(originalData);
  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>Horário</strong>
      </LabelAtom>
      <RangeScheduleAtom
        label="Ida"
        initialMin={scheduleRange.from.min}
        initialMax={scheduleRange.from.max}
        onChangeCallback={(minTime, maxTime) =>
          onFilter(minTime, maxTime, "from")
        }
      />
      <RangeScheduleAtom
        label="Volta"
        initialMin={scheduleRange.to.min}
        initialMax={scheduleRange.to.max}
        onChangeCallback={(minTime, maxTime) =>
          onFilter(minTime, maxTime, "to")
        }
      />
    </GridAtom>
  );
};
