import {
  GridAtom,
  TitleAtom,
  DividingLineAtom,
  ContainerAtom,
} from "../../atoms";
import OperatorRecommendsMolecule from "../../molecules/operatorRecommends";
import SearchRecapMolecule from "../../molecules/searchRecap";

export const SearchResultsOrganisms = () => {
  return (
    <ContainerAtom>
      <GridAtom gap={7} p={2}>
        <TitleAtom type="h1">Resultados da Pesquisa</TitleAtom>
        <SearchRecapMolecule />
        <DividingLineAtom orientation="h" />
        <OperatorRecommendsMolecule />
      </GridAtom>
    </ContainerAtom>
  );
};

export default SearchResultsOrganisms;
