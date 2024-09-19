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
import { navigateTo } from "@/utils";
import { useAtom } from "jotai";
import { useEffect } from "react";
import { HeaderVariant } from "../../type";

export const PackageDetailsSection = ({
  data,
  setVariant,
}: {
  data: FullPackageData;
  setVariant: React.Dispatch<React.SetStateAction<HeaderVariant>>;
}) => {
  const [packData, setPackData] = useAtom(packDataStore);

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
          navigateTo(`/custom-package/${packData.uuid_id}`);
        }}
        onEstimatorCallBack={() => {
          setVariant("collection");
        }}
        setStartListValue={() => {}}
      />
      <DividingLineAtom orientation="h" />
      <SearchDetailsMolecule data={data.package_search!} />
      <TitleAtom type="h2">Detalhes de Pacote </TitleAtom>
      <PackPriceDetail />
      <PackHotelDetail />
      <PackFlightDetail />
      <PackServicesDetail />
    </GridAtom>
  );
};
