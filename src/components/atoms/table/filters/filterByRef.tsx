import { GridAtom, InputTextAtom, LabelAtom } from "@/components/atoms";

export const FilterByReference = ({
  onFilterByTextBox,
}: {
  onFilterByTextBox: (e: any) => void;
}) => {
  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>Pesquisar termo ww</strong>
      </LabelAtom>
      <InputTextAtom
        onChangeCallback={(value) => onFilterByTextBox(value)}
        field={{
          placeholder: "e.g. 2909924",
        }}
      />
    </GridAtom>
  );
};
