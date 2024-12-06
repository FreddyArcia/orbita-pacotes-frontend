import {
  GridAtom,
  DividingLineAtom,
  ContainerAtom,
  TitleAtom,
} from "../../atoms";
import { SearchDetailsMolecule } from "../../molecules";
import { useEffect, useMemo, useState } from "react";
import { FullPackageData } from "@/api/packages/type";
import { RecommendedPackOrganism } from "./components/recommendedPack";
import { IconGoBack } from "@/components/atoms/iconGoBack";
import { useParams } from "react-router-dom";
import { CircularProgress } from "@mui/material";
import { useSearchPackage } from "@/hooks/apiQueri/useSearchPackage";
import { useAtom } from "jotai";
import { packDataHistoryStore } from "@/store/packages/packDataHistoryAtom";
import "./style.css";
import { BottomSheet } from "./components/bottomSheet";

export const CustomPackageOrganisms = () => {
  const { uuid: request_uuid } = useParams();
  const [packDataHistory] = useAtom(packDataHistoryStore);
  const [apiRespData, setApiRespData] = useState<FullPackageData | null>(null);
  const [loading, setLoading] = useState(false);
  const { handleSearchPackage } = useSearchPackage();

  const fullDataForJotai: FullPackageData = useMemo(() => {
    if (apiRespData) {
      return JSON.parse(JSON.stringify(apiRespData));
    }
  }, [apiRespData]);

  useEffect(() => {
    if (!apiRespData) {
      setLoading(true);
      handleSearchPackage({ request_uuid: request_uuid })
        .then((response) => {
          if (response) {
            const data = response as FullPackageData;
            setApiRespData(data);
          }
        })
        .finally(() => setLoading(false));
    }
  }, []);

  if (!request_uuid) return;

  return (
    <ContainerAtom>
      <GridAtom gap={6} p={2} p_xs={1}>
        <GridAtom>
          <TitleAtom
            startIcon={loading ? <CircularProgress /> : <IconGoBack url="/" />}
            type="h1"
          >
            Resultados de pesquisa
          </TitleAtom>
        </GridAtom>

        {fullDataForJotai && (
          <SearchDetailsMolecule data={fullDataForJotai.package_search!} />
        )}
        {fullDataForJotai && <DividingLineAtom orientation="h" />}
        <RecommendedPackOrganism
          request_uuid={request_uuid}
          fullDataForJotai={fullDataForJotai}
          apiRespData={apiRespData}
        />
      </GridAtom>
      {packDataHistory && <BottomSheet />}
    </ContainerAtom>
  );
};

export default CustomPackageOrganisms;
