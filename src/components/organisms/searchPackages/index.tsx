import { ContainerAtom, GridAtom, TitleAtom } from "../../atoms";
import SearchPackagesFormModules from "../../molecules/searchPackagesForm";

export const SearchPackagesOrganism = () => {
  return (
    <ContainerAtom>
      <GridAtom p={2} gap={6}>
        <GridAtom>
          <TitleAtom type="h1">Pesquisa</TitleAtom>
        </GridAtom>
        <SearchPackagesFormModules />
      </GridAtom>
    </ContainerAtom>
  );
};
export default SearchPackagesOrganism;
