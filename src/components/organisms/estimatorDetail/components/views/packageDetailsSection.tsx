import { FullPackageData } from "@/api/packages/type";
import { DividingLineAtom, GridAtom, TitleAtom } from "@/components/atoms";
import {
  MainPackageMolecule,
  SearchDetailsMolecule,
} from "@/components/molecules";
import {
  PackFlightDetail,
  PackHotelDetail,
  PackPriceDetail,
  PackServicesDetail,
} from "@/components/organisms/packageDetails/components";
import { packDataStore } from "@/store/packages/packDataAtom";
import { useAtom } from "jotai";
import { useEffect } from "react";
import { HeaderVariant } from "../../type";
import { useSearchPackage } from "@/hooks/apiQueri/useSearchPackage";

export const PackageDetailsSection = ({
  data,
  collection_uuid,
  setVariant,
}: {
  data: FullPackageData;
  collection_uuid: string;
  setVariant: React.Dispatch<React.SetStateAction<HeaderVariant>>;
}) => {
  const [packData, setPackData] = useAtom(packDataStore);
  const { handleSearchPackage } = useSearchPackage();

  useEffect(() => {
    setPackData(data);
  }, [data]);

  if (!packData) {
    return;
  }
  return (
    <GridAtom gap={6}>
      <MainPackageMolecule
        step={4}
        allServicesInclided
        onCallBack={() => {
          handleSearchPackage({
            data: packData.package_search?.availability_request,
            collection_uuid: collection_uuid,
          });
        }}
        onEstimatorCallBack={() => {
          setVariant("collection");
        }}
        setStartListValue={() => {}}
      />
      <DividingLineAtom orientation="h" />
      <SearchDetailsMolecule data={data.package_search!} />
      <TitleAtom type="h2">Detalhes de Pacote </TitleAtom>
      <PackPriceDetail loading={false} />
      <PackHotelDetail />
      <PackFlightDetail />
      <PackServicesDetail />
    </GridAtom>
  );
};
