import { PackageFlight } from "@/api/packages/type";
import { GridAtom, InputCheckBoxAtom, LabelAtom } from "@/components/atoms";
import { getBaggageOptions } from "@/components/molecules/packageOptions/libs/getBaggageOptions";
import { FormGroup } from "@mui/material";
import { useEffect, useState } from "react";

export const FilterByBaggage = ({
  data,
  onFilter,
}: {
  data: PackageFlight[];
  onFilter: (selectedBaggage: string[]) => void;
}) => {
  const [selectedBaggage, setSelectedBaggage] = useState<string[]>([]);
  const [baggageOptions, setBaggageOptions] = useState<
    { option: string; value: string }[]
  >([]);

  const handleBaggageChange = (values: { [key: string]: boolean }) => {
    const updatedBaggage = Object.entries(values)
      .filter(([, checked]) => checked)
      .map(([baggage]) => baggage);

    setSelectedBaggage(updatedBaggage); // Actualizar estado local
  };

  useEffect(() => {
    const options = getBaggageOptions(data);
    setBaggageOptions(options); // Generar las opciones dinámicamente
  }, [data]);

  useEffect(() => {
    onFilter(selectedBaggage); // Aplicar el filtro dinámicamente
  }, [selectedBaggage]);

  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>Bagagem</strong>
      </LabelAtom>
      <FormGroup>
        <GridAtom gap={1}>
          <InputCheckBoxAtom
            name="baggage"
            options={baggageOptions}
            onChangeCallback={handleBaggageChange}
          />
        </GridAtom>
      </FormGroup>
    </GridAtom>
  );
};
