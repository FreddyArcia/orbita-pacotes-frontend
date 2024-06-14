import {
  GridAtom,
  DividingLineAtom,
  ContainerAtom,
  TitleAtom,
} from "../../atoms";
import { SearchDetailsMolecule } from "../../molecules";
import {  useMemo, useState } from "react";
import { FullPackageData } from "@/api/packages/type";
import { HandleGoBack } from "./components/handleGoBack";
import { RecommendedPackOrganism } from "./components/recommendedPack";

export const CustomPackageOrganisms = () => {
  const [apiRespData, setApiRespData] = useState<FullPackageData | null>(null);

  const fullDataForJotai: FullPackageData = useMemo(() => {
    if (apiRespData) {
      return JSON.parse(JSON.stringify(apiRespData));
    }
  }, [apiRespData]);

  return (
    <ContainerAtom>
      <GridAtom gap={6} p={2} p_xs={1}>
        <GridAtom>
          <TitleAtom startIcon={<HandleGoBack />} type="h1">
            Resultados de pesquisa
          </TitleAtom>
        </GridAtom>

        <SearchDetailsMolecule data={fullDataForJotai?.package_search!} />
        <DividingLineAtom orientation="h" />
        <RecommendedPackOrganism
          fullDataForJotai={fullDataForJotai}
          setApiRespData={setApiRespData}
          apiRespData={apiRespData}
        />
      </GridAtom>
    </ContainerAtom>
  );
};

export default CustomPackageOrganisms;
