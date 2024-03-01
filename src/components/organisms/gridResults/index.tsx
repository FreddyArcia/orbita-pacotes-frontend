import { GridAtom, DividingLineAtom, ContainerAtom } from "../../atoms";
import {
  PackageOptionsMolecule,
  MainPackageMolecule,
  SearchRecapMolecule,
} from "../../molecules";
import fullData from "../../../api/testData/testPack.json";
import { useEffect } from "react";
import { CircularProgress } from "@mui/material";
import { useAtom } from "jotai";
import { packDataStore } from "../../../store/packDataAtom";
import { filterFirstItems } from "./utils/filterFirstItems";

export const GridResultsOrganisms = () => {
  const [packData, setPackData] = useAtom(packDataStore);

  useEffect(() => {
    if (fullData) {
      setPackData(filterFirstItems(fullData)!);
    }
  }, [fullData]);

  useEffect(() => {
    if (packData) {
      console.log(
        "[packData hotel_stays]",
        packData.package_hotel.hotel_stays[0].hotels[0].distributions
      );
    }
  }, [packData]);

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
            <PackageOptionsMolecule data={fullData} />
          </GridAtom>
        )}
      </GridAtom>
    </ContainerAtom>
  );
};

export default GridResultsOrganisms;
