import { Hotels } from "@/api/packages/type";
import { GridAtom, InputTextAtom, LabelAtom } from "@/components/atoms";

export const FilterByTerm = ({
  onFilter,
}: {
  onFilter: (
    term: string,
    keys: ("pension_type" | "room_type" | keyof Hotels)[]
  ) => void;
}) => {
  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>Pesquisar termo</strong>
      </LabelAtom>
      <InputTextAtom
        onChangeCallback={(value) =>
          onFilter(String(value), [
            "hotel_name",
            "hotel_address",
            "hotel_description",
            "pension_type",
            "room_type",
          ])
        }
        field={{
          placeholder: "e.g. 2909924",
        }}
      />
    </GridAtom>
  );
};
