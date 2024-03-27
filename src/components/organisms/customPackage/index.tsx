import { GridAtom, DividingLineAtom, ContainerAtom } from "../../atoms";
import {
  PackageOptionsMolecule,
  MainPackageMolecule,
  SearchDetailsMolecule,
} from "../../molecules";
import localData from "../../../api/testData/testPack.json";
import { useEffect, useMemo } from "react";
import { CircularProgress } from "@mui/material";
import { useAtom } from "jotai";
import { packDataStore } from "../../../store/packages/packDataAtom";
import { filterFirstItems } from "./utils/filterFirstItems";

export const CustomPackageOrganisms = () => {
  const [packData, setPackData] = useAtom(packDataStore);
  const fullData = useMemo(() => localData, []);

  useEffect(() => {
    if (fullData) {
      setPackData(filterFirstItems(fullData)!);
    }
  }, [fullData]);

  if (!packData) {
    return (
      <GridAtom justifyContent="center" alignItems="center">
        <CircularProgress />
      </GridAtom>
    );
  }

  return (
    <ContainerAtom>
      <GridAtom gap={6} p={2}>
        <SearchDetailsMolecule />
        <DividingLineAtom orientation="h" />
        <GridAtom gap={2}>
          <MainPackageMolecule />
          <PackageOptionsMolecule data={fullData} />
        </GridAtom>
      </GridAtom>
    </ContainerAtom>
  );
};

export default CustomPackageOrganisms;
