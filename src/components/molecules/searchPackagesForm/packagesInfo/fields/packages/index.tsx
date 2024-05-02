import { GridAtom, LabelAtom } from "@/components/atoms";
import AutocompletePackages from "../destination/components/autocomplete/AutocompleteAtom";
import { handlePackSelected } from "../../../lib/handlePackSelected";
import {
  Packages,
} from "@/api/packages/filterAndSearch/type";
import { DataTofieldsIt } from "../..";

interface PackagesFieldProps {
  packages: Array<Packages>;
  setDataToFields: React.Dispatch<React.SetStateAction<DataTofieldsIt | null>>
}

export const PackagesFieldMolecule = ({
  packages,
  setDataToFields,
}: PackagesFieldProps) => {
  return (
    <GridAtom style={{ flex: 1, minWidth: 200 }}>
      <LabelAtom htmlFor="destination" important={true}>
        Pacote
      </LabelAtom>
      <AutocompletePackages
        packages={packages}
        callBack={(data) => {
          handlePackSelected(
            data,
            setDataToFields,
          );
        }}
      />
    </GridAtom>
  );
};
