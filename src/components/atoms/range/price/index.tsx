import { GridAtom, InputTextAtom, SliderInputAtom } from "../..";
import { useEffect, useState } from "react";
import EuroRoundedIcon from "@mui/icons-material/EuroRounded";
import "./style.css";
import DividingLineAtom from "../../dividingLine";

export const RangePriceAtom = ({
  onChangeCallback,
  initialMin,
  initialMax,
}: {
  onChangeCallback: (minPrice: number, maxPrice: number) => void;
  initialMin: number;
  initialMax: number;
}) => {
  const minDistance = 100;
  const [price, setPrice] = useState<number[]>([initialMin, initialMax]);

  useEffect(() => {
    if (price[0] !== initialMin || price[1] !== initialMax) {
      setPrice([initialMin, initialMax]);
    }
  }, [initialMin, initialMax]);

  const handleChangeRange = (
    _event: Event,
    newValue: number | number[],
    activeThumb: number
  ) => {
    if (!Array.isArray(newValue)) return;
    if (newValue[1] - newValue[0] < minDistance) {
      if (activeThumb === 0) {
        const clamped = Math.min(newValue[0], initialMax - minDistance);
        setPrice([clamped, clamped + minDistance]);
        onChangeCallback(clamped, clamped + minDistance);
      } else {
        const clamped = Math.max(newValue[1], minDistance);
        setPrice([clamped - minDistance, clamped]);
        onChangeCallback(clamped - minDistance, clamped);
      }
    } else {
      setPrice(newValue);
      onChangeCallback(newValue[0], newValue[1]);
    }
  };

  const handleMaxvalueInput = (value: number) => {
    if (isNaN(value) || value < 0 || value < price[0] + minDistance) return;
    setPrice([price[0], value]);
    onChangeCallback(price[0], value);
  };

  const handleMinvalueInput = (value: number) => {
    if (isNaN(value) || value < 0 || value > initialMax) return;
    if (value < price[1] - minDistance) {
      setPrice([value, price[1]]);
      onChangeCallback(value, price[1]);
    } else {
      setPrice([price[0], price[1]]);
    }
  };

  return (
    <GridAtom
      className="RangePriceAtom"
      style={{ width: "100%" }}
      direction="row"
      alignItems="center"
      gap={2}
    >
      <GridAtom style={{ flex: 5 }} gap={1}>
        <span className="label">Min.</span>
        <GridAtom
          direction="row"
          alignItems="center"
          justifyContent="flex-end"
          style={{ position: "relative" }}
        >
          <InputTextAtom
            field={{ }}
            type="number"
            defaultValue={price[0]}
            onChangeCallback={(value) => {
              handleMinvalueInput(value as number);
            }}
          />
          <span className="icon">
            <EuroRoundedIcon />
          </span>
        </GridAtom>
      </GridAtom>
      <GridAtom
        style={{ flex: 2, maxWidth: 8, paddingTop: 20 }}
        alignItems="center"
        justifyContent="center"
      >
        <DividingLineAtom
          orientation="h"
          style={{ background: "#397189", height: 2 }}
        />
      </GridAtom>
      <GridAtom style={{ flex: 5 }} gap={1}>
        <span className="label">Máx.</span>
        <GridAtom
          direction="row"
          alignItems="center"
          justifyContent="flex-end"
          style={{ position: "relative" }}
        >
          <InputTextAtom
            type="number"
            defaultValue={price[1]}
            onChangeCallback={(value) => {
              handleMaxvalueInput(value as number);
            }}
            field={{ }}
          />
          <span className="icon">
            <EuroRoundedIcon />
          </span>
        </GridAtom>
      </GridAtom>
      <SliderInputAtom
        className="Slider"
        getAriaLabel={() => "Minimum distance shift"}
        value={price}
        onChange={handleChangeRange}
        max={initialMax}
        min={initialMin}
      />
    </GridAtom>
  );
};
