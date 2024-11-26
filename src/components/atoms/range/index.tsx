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
  min: number;
  step?: number;
  className: string;
}

export const SliderInputAtom = ({
  getAriaLabel,
  value,
  onChange,
  max,
  min,
  step,
  className,
}: SliderInputAtomProps) => {
  return (
    <GridAtom className={className}>
      <Slider
        getAriaLabel={getAriaLabel}
        value={value}
        size="medium"
        onChange={onChange}
        disableSwap
        max={max}
        min={min}
        style={{ width: "100%" }}
        step={step}
      />
    </GridAtom>
  );
};
export default SliderInputAtom;
