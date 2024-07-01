import {
  GridAtom,
  LabelAtom,
  OptionsSelectAtomIt,
  SelectAtom,
} from "@/components/atoms";
interface NightsFieldProps {
  dataToNights: OptionsSelectAtomIt[] | null;
  onCallBack: (data: string) => void;
  disabled: boolean;
}
export const NightsFieldMolecule = ({
  dataToNights,
  onCallBack,
  disabled,
}: NightsFieldProps) => {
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
