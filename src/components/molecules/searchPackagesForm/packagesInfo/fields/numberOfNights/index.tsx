import {
  GridAtom,
  LabelAtom,
  OptionsSelectAtomIt,
  SelectAtom,
} from "@/components/atoms";
interface NightsFieldProps {
  dataToNights: OptionsSelectAtomIt[] | null;
}
export const NightsFieldMolecule = ({
  dataToNights,
}: NightsFieldProps) => {
  return (
    <GridAtom style={{ flex: 1, minWidth: 200 }}>
      <LabelAtom
        htmlFor="number_of_nights"
        important={true}
        disabled={!dataToNights}
      >
        Número de Noites
      </LabelAtom>
      <SelectAtom
        disabled={!dataToNights}
        important={true}
        id="number_of_nights"
        placeholder="Selecionar"
        options={dataToNights! ?? []}
        onChangeCallback={(value: string) => console.log(parseInt(value))}
      />
    </GridAtom>
  );
};
