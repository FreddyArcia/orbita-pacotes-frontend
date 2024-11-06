import { GridAtom, LabelAtom, OptionsSelectAtomIt, SelectAtom } from "@/components/atoms";

export const FilterBySelect = <T,>({
  name,
  options,
  columnName,
  onChangeCallback,
}: {
  name: string;
  columnName: keyof T;
  options: OptionsSelectAtomIt[];
  onChangeCallback: (data: string, columnName: keyof T) => void
}) => {
  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>{name}</strong>
      </LabelAtom>
      <SelectAtom
        name={String(columnName)}
        options={options}
        placeholder="Selecionar"
        onChangeCallback={(value) => {
          onChangeCallback(value, columnName);
        }}
      />
    </GridAtom>
  );
};
