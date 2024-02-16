import { GridAtom, DividingLineAtom, ContainerAtom, } from "../../atoms";
import { OperatorRecommendsMolecule, ResultSummaryCardMolecule, SearchRecapMolecule } from "../../molecules";


export const GridResultsOrganisms = () => {
  return (
    <ContainerAtom>
      <GridAtom gap={7} p={2}>
        <SearchRecapMolecule />
        <DividingLineAtom orientation="h" />
        <ResultSummaryCardMolecule />
        <DividingLineAtom orientation="h" />
        <OperatorRecommendsMolecule />
      </GridAtom>
    </ContainerAtom>
  );
};

export default GridResultsOrganisms;
