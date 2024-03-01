import { Slider } from "@mui/material";
import { GridAtom, InputTextAtom } from "../..";
import { useState } from "react";
import EuroRoundedIcon from "@mui/icons-material/EuroRounded";
import "./style.css";
import DividingLine from "../../dividingLine";

export const RangePriceAtom = () => {
  const minDistance = 100;
  const maxRangeValue = 7999;
  const [price, setPrice] = useState<number[]>([0, maxRangeValue]);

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
        const clamped = Math.min(newValue[0], 9999 - minDistance);
        setPrice([clamped, clamped + minDistance]);
      } else {
        const clamped = Math.max(newValue[1], minDistance);
        setPrice([clamped - minDistance, clamped]);
      }
    } else {
      setPrice(newValue as number[]);
    }
  };

  const handleMinvalueInput = (e: number) => {
    e < price[1] - minDistance
      ? setPrice([e, price[1]])
      : setPrice([price[0], price[1]]);
  };
  return (
    <GridAtom
      nameClass="RangePriceAtom"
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
            type="number"
            defaultValue={price[0]}
            onChangeCallback={(e) => {
              handleMinvalueInput(e as number);
            }}
            placeholder=""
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
        <DividingLine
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
            onChangeCallback={(e) => {
              setPrice([price[0], e as number]);
            }}
            placeholder=""
          />
          <span className="icon">
            <EuroRoundedIcon />
          </span>
        </GridAtom>
      </GridAtom>
      <GridAtom nameClass="Slider">
        <Slider
          getAriaLabel={() => "Minimum distance shift"}
          value={price} size="medium"
          onChange={handleChangeRange}
          disableSwap
          max={maxRangeValue}
          style={{ width: "100%" }}
        />
      </GridAtom>
    </GridAtom>
  );
};
