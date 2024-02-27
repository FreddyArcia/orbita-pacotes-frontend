import { GridAtom, DividingLineAtom, ContainerAtom } from "../../atoms";
import {
  PackageOptionsMolecule,
  MainPackageMolecule,
  SearchRecapMolecule,
} from "../../molecules";
import fullData from "../../../api/testData/testPack.json";
import { useEffect } from "react";
import useFilterFirstItems from "./hooks/useFilterFirstItems";
import { CircularProgress } from "@mui/material";
import { useAtom } from "jotai";
import { packDataStore } from "../../../store/packDataAtom";

export const GridResultsOrganisms = () => {
  const filteredData = useFilterFirstItems(fullData);

  const [packData, setPackData] = useAtom(packDataStore);

  useEffect(() => {
    setPackData(filteredData);
  }, [filteredData]);

  return (
    <ContainerAtom>
      <GridAtom gap={6} p={2}>
        <SearchRecapMolecule />
        <DividingLineAtom orientation="h" />
        {!packData || !fullData ? (
          <GridAtom justifyContent="center" alignItems="center">
            <CircularProgress />
          </GridAtom>
        ) : (
          <GridAtom gap={2}>
            <MainPackageMolecule data={packData} />
            <PackageOptionsMolecule
              data={fullData}
            />
          </GridAtom>
        )}
      </GridAtom>
    </ContainerAtom>
  );
};

export default GridResultsOrganisms;
