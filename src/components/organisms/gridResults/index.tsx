import { GridAtom, DividingLineAtom, ContainerAtom, } from "../../atoms";
import { ResultSummaryCardMolecule, SearchRecapMolecule } from "../../molecules";
import { GridPackageOptionsMolecule } from "../../molecules/gridPackageOptions/gridPackageOptions";


export const GridResultsOrganisms = () => {
  return (
    <ContainerAtom>
      <GridAtom gap={7} p={2}>
        <SearchRecapMolecule /> 
        <DividingLineAtom orientation="h" />
        <ResultSummaryCardMolecule />
        <GridPackageOptionsMolecule />
      </GridAtom>
    </ContainerAtom>
  );
};

export default GridResultsOrganisms;
