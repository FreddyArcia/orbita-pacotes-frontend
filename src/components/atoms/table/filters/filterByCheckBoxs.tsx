import {
  GridAtom,
  InputCheckBoxAtom,
  LabelAtom,
  OptionsSelectAtomIt,
} from "@/components/atoms";

export const FilterByCheckBoxs = <T,>({
  name,
  options,
  columnName,
  onChangeCallback,
}: {
  name: string;
  columnName: keyof T;
  options: OptionsSelectAtomIt[];
  onChangeCallback: (
    checkboxValues: {
      [key: string]: boolean;
    },
    columnName: keyof T
  ) => void;
}) => {
  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>{name}</strong>
      </LabelAtom>
      <InputCheckBoxAtom
        name={String(columnName)}
        options={options}
        checkedAll={true}
        onChangeCallback={(value) => {
          onChangeCallback(value, columnName);
        }}
      />
    </GridAtom>
  );
};
