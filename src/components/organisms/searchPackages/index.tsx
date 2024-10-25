import { ContainerAtom, GridAtom, TitleAtom } from "../../atoms";
import { SearchPackagesFormModules } from "./components";

export const SearchPackagesOrganism = () => {
  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <TitleAtom type="h1">Pesquisa</TitleAtom>
        <SearchPackagesFormModules />
      </GridAtom>
    </ContainerAtom>
  );
};
export default SearchPackagesOrganism;
