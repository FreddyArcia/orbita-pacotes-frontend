import { PackageHotel } from "@/api/packages/type";
import { GridAtom, InputCheckBoxAtom, LabelAtom } from "@/components/atoms";
import { OptionsCheckBoxAtomIt } from "@/components/atoms/inputCheckbox/type";
import { getStarOptions } from "@/components/molecules/packageOptions/libs/getStarOptions";
import { FormGroup } from "@mui/material";
import { useEffect, useState } from "react";

export const FilterByStars = ({
  onFilter,
  originalData,
}: {
  onFilter: (selectedStars: string[]) => void;
  originalData: PackageHotel;
}) => {
  const [selectedStars, setSelectedStars] = useState<string[]>([]);
  const [starOptions, setStarOptions] = useState<OptionsCheckBoxAtomIt[]>([]);

  const handleStarChange = (values: { [key: string]: boolean }) => {
    const updatedStars = Object.entries(values)
      .filter(([, checked]) => checked)
      .map(([star]) => star);

    setSelectedStars(updatedStars);
  };
  useEffect(() => {
    const options = getStarOptions(originalData);
    setStarOptions(options);
  }, [originalData]);
  useEffect(() => {
    onFilter(selectedStars);
  }, [selectedStars]);
  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>Categorias</strong>
      </LabelAtom>
      <FormGroup>
        <GridAtom gap={1}>
          <InputCheckBoxAtom
            name="zone"
            options={starOptions}
            onChangeCallback={(values) => handleStarChange(values)}
          />
        </GridAtom>
      </FormGroup>
    </GridAtom>
  );
};
