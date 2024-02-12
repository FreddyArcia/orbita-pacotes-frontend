import { useAtom } from "jotai";
import {
  GridAtom,
  TitleAtom,
  DividingLineAtom,
  ContainerAtom,
} from "../../atoms";
import { SearchRecapMolecule, OperatorDetailMolecule } from "../../molecules";
import { comparatorDataAtom } from "../../../store";

export const SearchDetailOrganisms = () => {
  const [comparatorData] = useAtom(comparatorDataAtom)
  
  return (
    <ContainerAtom>
      <GridAtom gap={7} p={2}>
        <TitleAtom type="h1">{comparatorData.hotel}</TitleAtom>
        <SearchRecapMolecule />
        <DividingLineAtom orientation="h" />
        <OperatorDetailMolecule />
      </GridAtom>
    </ContainerAtom>
  );
};

export default SearchDetailOrganisms;
