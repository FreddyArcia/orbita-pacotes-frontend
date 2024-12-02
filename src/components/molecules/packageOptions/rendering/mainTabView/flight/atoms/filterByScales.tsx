import { PackageFlight } from "@/api/packages/type";
import { GridAtom, InputCheckBoxAtom, LabelAtom } from "@/components/atoms";
import { getScaleOptions } from "@/components/molecules/packageOptions/libs/getScaleOptions";
import { FormGroup } from "@mui/material";
import { useEffect, useState } from "react";

export const FilterByScales = ({
  data,
  onFilter,
}: {
  data: PackageFlight[];
  onFilter: (selectedScales: string[]) => void;
}) => {
  const [selectedScales, setSelectedScales] = useState<string[]>([]);
  const [scaleOptions, setScaleOptions] = useState<
    { option: string; value: string }[]
  >([]);

  const handleScaleChange = (values: { [key: string]: boolean }) => {
    const updatedScales = Object.entries(values)
      .filter(([, checked]) => checked)
      .map(([scale]) => scale);

    setSelectedScales(updatedScales);
  };

  useEffect(() => {
    const options = getScaleOptions(data);
    setScaleOptions(options);
  }, [data]);

  useEffect(() => {
    onFilter(selectedScales);
  }, [selectedScales]);

  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>Escalas</strong>
      </LabelAtom>
      <FormGroup>
        <GridAtom gap={1}>
          <InputCheckBoxAtom
            name="scala"
            options={scaleOptions}
            onChangeCallback={(values) => handleScaleChange(values)}
          />
        </GridAtom>
      </FormGroup>
    </GridAtom>
  );
};
