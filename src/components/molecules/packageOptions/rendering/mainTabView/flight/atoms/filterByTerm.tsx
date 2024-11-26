import { FlightDetails, FlightInfo } from "@/api/packages/type";
import { GridAtom, InputTextAtom, LabelAtom } from "@/components/atoms";

export const FilterByTerm = ({
  onFilter,
}: {
  onFilter: (
    term: string,
    keys: (keyof FlightInfo | keyof FlightDetails)[]
  ) => void;
}) => {
  const handleFilterTerm = (term: string) => {
    onFilter(term, [
      "airlineName",
      "airport_code",
      "location",
      "flight_class",
      "baggage_weight",
    ]);
  };
  return (
    <GridAtom>
      <LabelAtom htmlFor="">
        <strong>Pesquisar termo</strong>
      </LabelAtom>
      <InputTextAtom
        onChangeCallback={(term) => handleFilterTerm(term as string)}
        field={{
          placeholder: "e.g. 2909924",
        }}
      />
    </GridAtom>
  );
};
