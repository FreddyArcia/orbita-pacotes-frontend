import { GridAtom, SliderInputAtom } from "../..";
import { useState } from "react";
import "./style.css";
import DividingLineAtom from "../../dividingLine";

interface RangeScheduleAtomProps {
  label: string;
}

export const RangeScheduleAtom = ({ label }: RangeScheduleAtomProps) => {
  const minDistance = 0;
  const maxRangeValue = 24;
  const [price, setPrice] = useState<number[]>([minDistance, maxRangeValue]);

  const handleChangeRange = (
    _event: Event,
    newValue: number | number[],
    activeThumb: number
  ) => {
    if (!Array.isArray(newValue)) {
      return;
    }
    if (newValue[1] - newValue[0] < minDistance) {
      if (activeThumb === 0) {
        const clamped = Math.min(newValue[0], maxRangeValue - minDistance);
        setPrice([clamped, clamped + minDistance]);
      } else {
        const clamped = Math.max(newValue[1], minDistance);
        setPrice([clamped - minDistance, clamped]);
      }
    } else {
      setPrice(newValue);
    }
  };

  return (
    <GridAtom nameClass="RangeScheduleAtom" style={{ width: "100%" }}>
      <GridAtom direction="row" justifyContent="center">
        <GridAtom style={{ flex: 3 }}>
          <span className="TitleLabel">{label}</span>
        </GridAtom>
        <GridAtom
          direction="row"
          alignItems="center"
          justifyContent="flex-end"
          style={{ flex: 1, textAlign: "right", flexWrap: "nowrap" }}
          gap={1}
        >
          <GridAtom style={{ flex: 1 }}>
            <span className="HourLabel">{price[0]}:00</span>
          </GridAtom>
          <GridAtom
            style={{ width: 8, paddingTop: 0 }}
            alignItems="center"
            justifyContent="center"
          >
            <DividingLineAtom
              orientation="h"
              style={{ background: "#397189", height: 2 }}
            />
          </GridAtom>
          <GridAtom style={{ flex: 1 }}>
            <span className="HourLabel">{price[1]}:00</span>
          </GridAtom>
        </GridAtom>
      </GridAtom>
      <SliderInputAtom
        nameClass="Slider"
        getAriaLabel={() => "Minimum distance shift"}
        value={price}
        onChange={handleChangeRange}
        max={maxRangeValue}
      />
    </GridAtom>
  );
};
