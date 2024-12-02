import { useEffect } from "react";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { navigateTo } from "@/utils";
import { GridAtom, ContainerAtom, TitleAtom } from "../../atoms";
import { MainPackageMolecule } from "../../molecules";
import {
  ActionsModule,
  PackPriceDetail,
  PackHotelDetail,
  PackFlightDetail,
  PackServicesDetail,
} from "./components";
import "./style.css";
import { IconGoBack } from "@/components/atoms/iconGoBack";
import { useParams } from "react-router-dom";
import { useCourier } from "@/lib/CourierContext";
import { usePackPriceDetail } from "./hooks/usePackPriceDetail";

export const PackageDetailsOrganisms = () => {
  const [packData] = useAtom(packDataStore);
  const { uuid: request_uuid } = useParams();
  const { setCourier } = useCourier();
  const { packDetails, loading } = usePackPriceDetail();

  useEffect(() => {
    if (!packData || !packData.package_search) {
      navigateTo(`/custom-package/${request_uuid}`);
    }
  }, [packData, request_uuid]);

  useEffect(() => {
    setCourier({
      type: "loading",
      isOpen: loading,
    });
  }, [loading]);

  if (!packData || !packData?.package_search) {
    return;
  }

  return (
    <ContainerAtom>
      <GridAtom gap={6} p={2} p_xs={1}>
        <GridAtom>
          <TitleAtom
            startIcon={<IconGoBack url={`/custom-package/${request_uuid}`} />}
            type="h1"
          >
            Detalhes de pacote
          </TitleAtom>
        </GridAtom>
        <GridAtom gap={6}>
          <MainPackageMolecule
            loading={loading}
            step={2}
            allServicesInclided
            onCallBack={() => navigateTo(`/check_out/${request_uuid}`)}
            setStartListValue={() => {
              navigateTo(`/custom-package/${request_uuid}`);
            }}
          />

          <PackPriceDetail packDetails={packDetails} loading={loading} />
          <PackHotelDetail />
          <PackFlightDetail />
          <PackServicesDetail />

          <ActionsModule
            request_uuid={request_uuid}
            onCallBack={() => navigateTo(`/check_out/${request_uuid}`)}
          />
        </GridAtom>
      </GridAtom>
    </ContainerAtom>
  );
};

export default PackageDetailsOrganisms;
