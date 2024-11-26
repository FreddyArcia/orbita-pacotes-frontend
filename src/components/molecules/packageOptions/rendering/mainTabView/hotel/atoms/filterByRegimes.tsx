import { useState, useEffect } from "react";
import { GridAtom, LabelAtom, InputCheckBoxAtom } from "@/components/atoms";

import { PackageHotel } from "@/api/packages/type";
import { getPensionTypeOptions } from "@/components/molecules/packageOptions/libs/getPensionTypeOptions";

export const FilterByRegimes = ({
  originalData,
  onFilter,
}: {
  originalData: PackageHotel;
  onFilter: (selectedRegimes: string[]) => void;
}) => {
  const [selectedRegimes, setSelectedRegimes] = useState<string[]>([]);
  const [regimeOptions, setRegimeOptions] = useState<
    { option: string; value: string }[]
  >([]);

  useEffect(() => {
    const options = getPensionTypeOptions(originalData);
    setRegimeOptions(options);
  }, [originalData]);

  const handleRegimeChange = (values: { [key: string]: boolean }) => {
    const updatedRegimes = Object.entries(values)
      .filter(([, checked]) => checked) 
      .map(([regime]) => regime);

    setSelectedRegimes(updatedRegimes);
  };

  useEffect(() => {
    onFilter(selectedRegimes);
  }, [selectedRegimes]);

  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>Regimes</strong>
      </LabelAtom>
      <InputCheckBoxAtom
        name="regimes"
        options={regimeOptions}
        onChangeCallback={(values) => handleRegimeChange(values)}
      />
    </GridAtom>
  );
};
