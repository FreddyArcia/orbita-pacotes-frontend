import {
  GridAtom,
  TitleAtom,
  DividingLineAtom,
  ContainerAtom,
} from "../../atoms";
import { SearchRecapMolecule, OperatorDetailMolecule } from "../../molecules";

export const SearchDetailOrganisms = () => {
  
  return (
    <ContainerAtom>
      <GridAtom gap={7} p={2}>
        <TitleAtom type="h1">{'Nombre del hotel'}</TitleAtom>
        <SearchRecapMolecule />
        <DividingLineAtom orientation="h" />
        <OperatorDetailMolecule />
      </GridAtom>
    </ContainerAtom>
  );
};

export default SearchDetailOrganisms;
