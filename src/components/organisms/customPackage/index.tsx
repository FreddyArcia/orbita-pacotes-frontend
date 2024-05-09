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
import { FullPackageData } from "@/api/packages/type";
import { searchFormDataStore } from "@/store/packages/searchFormDataAtom";

export const CustomPackageOrganisms = () => {
  const [searchFormData] = useAtom(searchFormDataStore)
  const [packData, setPackData] = useAtom(packDataStore);
  const fullData: FullPackageData = useMemo(() => localData, []);

  const fullDataForJotai: FullPackageData = useMemo(() => JSON.parse(JSON.stringify(localData)), []);

  useEffect(() => {
    if (fullDataForJotai) {
      setPackData(filterFirstItems(fullDataForJotai)!);
    }
  }, [fullDataForJotai]);

  useEffect(() => {
    if (searchFormData) {
      console.log('[searchFormData]', searchFormData);
    }
  }, [searchFormData]);

  if (!packData) {
    return (
      <GridAtom justifyContent="center" alignItems="center">
        <CircularProgress />
      </GridAtom>
    );
  }

  return (
    <ContainerAtom>
      <GridAtom gap={6} p={2} p_xs={1}>
        <SearchDetailsMolecule data={fullDataForJotai.package_search} />
        <DividingLineAtom orientation="h" />
        <GridAtom gap={2}>
          <MainPackageMolecule />
          <PackageOptionsMolecule packageData={fullData} />
        </GridAtom>
      </GridAtom>
    </ContainerAtom>
  );
};

export default CustomPackageOrganisms;
