import { GridAtom, SliderInputAtom } from "../..";
import { useState, useEffect } from "react";
import "./style.css";
import DividingLineAtom from "../../dividingLine";

interface RangeScheduleAtomProps {
  label: string;
  initialMin: string; // Formato "hh:mm"
  initialMax: string; // Formato "hh:mm"
  onChangeCallback: (minTime: string, maxTime: string) => void; // Devuelve "hh:mm"
}

export const RangeScheduleAtom = ({
  label,
  initialMin,
  initialMax,
  onChangeCallback,
}: RangeScheduleAtomProps) => {
  const [range, setRange] = useState<number[]>([
    convertTimeToDecimal(initialMin),
    convertTimeToDecimal(initialMax),
  ]);

  useEffect(() => {
    // Actualizar el rango si initialMin o initialMax cambian
    setRange([convertTimeToDecimal(initialMin), convertTimeToDecimal(initialMax)]);
  }, [initialMin, initialMax]);

  const handleChangeRange = (
    _event: Event,
    newValue: number | number[],
    _activeThumb: number
  ) => {
    if (!Array.isArray(newValue)) return;

    setRange(newValue as number[]);

    // Convertir a formato "hh:mm" y llamar al callback
    const [minTime, maxTime] = newValue.map(convertDecimalToTime);
    onChangeCallback(minTime, maxTime);
  };

  return (
    <GridAtom className="RangeScheduleAtom" style={{ width: "100%" }}>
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
            <span className="HourLabel">{convertDecimalToTime(range[0])}</span>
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
            <span className="HourLabel">{convertDecimalToTime(range[1])}</span>
          </GridAtom>
        </GridAtom>
      </GridAtom>
      <SliderInputAtom
        className="Slider"
        getAriaLabel={() => "Minimum distance shift"}
        value={range}
        onChange={handleChangeRange}
        max={24}
        min={0}
        step={0.25} // Intervalos de 15 minutos
      />
    </GridAtom>
  );
};

// Función para convertir "hh:mm" a formato decimal
const convertTimeToDecimal = (time: string): number => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours + minutes / 60;
};

// Función para convertir formato decimal a "hh:mm"
const convertDecimalToTime = (decimal: number): string => {
  const hours = Math.floor(decimal);
  const minutes = Math.round((decimal - hours) * 60);
  return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`;
};
