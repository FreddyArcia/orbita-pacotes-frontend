import { GridAtom, DividingLineAtom, ContainerAtom } from "../../atoms";
import {
  GridPackageOptionsMolecule,
  ResultSummaryCardMolecule,
  SearchRecapMolecule,
} from "../../molecules";

export const GridResultsOrganisms = () => {
  return (
    <ContainerAtom>
      <GridAtom gap={6} p={2}>
        <SearchRecapMolecule />
        <DividingLineAtom orientation="h" />
        <ResultSummaryCardMolecule />
        <GridPackageOptionsMolecule />
      </GridAtom>
    </ContainerAtom>
  );
};

export default GridResultsOrganisms;
