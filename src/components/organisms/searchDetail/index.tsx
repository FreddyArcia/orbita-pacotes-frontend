import {
  GridAtom,
  TitleAtom,
  DividingLineAtom,
  ContainerAtom,
} from "../../atoms";
import { OperatorDetailMolecule } from "../../molecules";

export const SearchDetailOrganisms = () => {
  
  return (
    <ContainerAtom>
      <GridAtom gap={7} p={2}>
        <TitleAtom type="h1">{'Nombre del hotel'}</TitleAtom>
        <DividingLineAtom orientation="h" />
        <OperatorDetailMolecule />
      </GridAtom>
    </ContainerAtom>
  );
};

export default SearchDetailOrganisms;
