import { Slider } from "@mui/material";
import { GridAtom } from "..";
interface SliderInputAtomProps {
  getAriaLabel: () => string;
  value: number[];
  onChange: (
    _event: Event,
    newValue: number | number[],
    activeThumb: number
  ) => void;
  max: number;
  nameClass: string;
}

export const SliderInputAtom = ({
  getAriaLabel,
  value,
  onChange,
  max,
  nameClass,
}: SliderInputAtomProps) => {
  return (
    <GridAtom nameClass={nameClass}>
      <Slider
        getAriaLabel={getAriaLabel}
        value={value}
        size="medium"
        onChange={onChange}
        disableSwap
        max={max}
        style={{ width: "100%" }}
      />
    </GridAtom>
  );
};
export default SliderInputAtom;
