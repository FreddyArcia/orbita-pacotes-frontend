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
import { useCourier } from "@/lib/CourierContext";
import { availability_flow } from "@/api/packages/filterAndSearch";
import { CircularProgress } from "@mui/material";

export const CustomPackageOrganisms = () => {
  const { uuid: request_uuid } = useParams();
  const { setCourier } = useCourier();
  const [apiRespData, setApiRespData] = useState<FullPackageData | null>(null);
  const [loading, setLoading] = useState(false);

  if (!request_uuid) return;

  const fullDataForJotai: FullPackageData = useMemo(() => {
    if (apiRespData) {
      return JSON.parse(JSON.stringify(apiRespData));
    }
  }, [apiRespData]);

  useEffect(() => {
    if (!apiRespData) {
      setLoading(true);
      setCourier({
        type: "loading",
        isOpen: true,
      });
      availability_flow({ request_uuid: request_uuid })
        .then((result) => {
          const data = result.data as FullPackageData;
          setApiRespData(data);
        })
        .finally(() => {
          setCourier({
            type: "loading",
            isOpen: false,
          });
          setLoading(false);
        });
    }
  }, []);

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
    </ContainerAtom>
  );
};

export default CustomPackageOrganisms;
