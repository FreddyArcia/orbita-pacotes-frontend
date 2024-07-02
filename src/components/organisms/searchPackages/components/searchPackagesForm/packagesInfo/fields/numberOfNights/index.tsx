import {
  GridAtom,
  LabelAtom,
  OptionsSelectAtomIt,
  SelectAtom,
} from "@/components/atoms";
import { useMemo } from "react";
interface NightsFieldProps {
  cleanValue: boolean;
  dataToNights: OptionsSelectAtomIt[] | null;
  onCallBack: (data: string) => void;
  disabled: boolean;
}
export const NightsFieldMolecule = ({
  cleanValue,
  dataToNights,
  onCallBack,
  disabled,
}: NightsFieldProps) => {
  const needCleanValue = useMemo<boolean>(() => cleanValue, [cleanValue]);
  return (
    <GridAtom style={{ flex: 1, minWidth: 200 }}>
      <LabelAtom
        htmlFor="number_of_nights"
        important={true}
        disabled={disabled}
      >
        Número de Noites
      </LabelAtom>
      <SelectAtom
        cleanValue={needCleanValue}
        variant="listStyle"
        disabled={disabled}
        important={true}
        id="number_of_nights"
        placeholder="Selecionar"
        options={dataToNights! ?? []}
        onChangeCallback={(value) => {
          onCallBack(value as string);
        }}
      />
    </GridAtom>
  );
};
