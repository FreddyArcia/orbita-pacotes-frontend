import { GridAtom, DividingLineAtom, ContainerAtom } from "../../atoms";
import {
  PackageOptionsMolecule,
  MainPackageMolecule,
  SearchRecapMolecule,
} from "../../molecules";
import data from '../../../api/testData/testPack.json'

export const GridResultsOrganisms = () => {
  return (
    <ContainerAtom>
      <GridAtom gap={6} p={2}>
        <SearchRecapMolecule />
        <DividingLineAtom orientation="h" />
        <MainPackageMolecule data={data} />
        <PackageOptionsMolecule data={data} />
      </GridAtom>
    </ContainerAtom>
  );
};

export default GridResultsOrganisms;
