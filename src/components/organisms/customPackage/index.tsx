import {
  GridAtom,
  DividingLineAtom,
  ContainerAtom,
  TitleAtom,
} from "../../atoms";
import { SearchDetailsMolecule } from "../../molecules";
import { useMemo, useState } from "react";
import { FullPackageData } from "@/api/packages/type";
import { RecommendedPackOrganism } from "./components/recommendedPack";
import { IconGoBack } from "@/components/atoms/iconGoBack";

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
          <TitleAtom startIcon={<IconGoBack url="/" />} type="h1">
            Resultados de pesquisa
          </TitleAtom>
        </GridAtom>

        {fullDataForJotai && (
          <SearchDetailsMolecule data={fullDataForJotai.package_search!} />
        )}
        {fullDataForJotai && <DividingLineAtom orientation="h" />}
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
