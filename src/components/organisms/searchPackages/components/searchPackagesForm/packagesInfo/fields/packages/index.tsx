import { GridAtom, LabelAtom } from "@/components/atoms";
import AutocompletePackages, { OptionAuto } from "../destination/components/autocomplete/AutocompleteAtom";
import { handlePackSelected } from "../../../lib/handlePackSelected";
import {
  Packages,
} from "@/api/packages/filterAndSearch/type";
import { DataTofieldsIt } from "../../type";

interface PackagesFieldProps {
  packages: Array<Packages>;
  setDataToFields: React.Dispatch<React.SetStateAction<DataTofieldsIt | null>>
  onCallBack: (data:OptionAuto | null) => void
}

export const PackagesFieldMolecule = ({
  packages,
  setDataToFields,
  onCallBack,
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
          onCallBack(data)
        }}
      />
    </GridAtom>
  );
};
