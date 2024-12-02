import {
  MainPackageMolecule,
  PackageOptionsMolecule,
} from "@/components/molecules";
import { FullPackageData } from "@/api/packages/type";
import { GridAtom } from "@/components/atoms";
import { useSmoothScroll } from "@/hooks/useScrolling";
import { navigateTo } from "@/utils";
import { Box } from "@mui/material";
import { useAtom } from "jotai";
import { useEffect, useMemo, useState } from "react";
import useHandleAllServicesIncluded from "../hook/useHandleAllServicesIncluded";
import { packDataStore } from "@/store/packages/packDataAtom";
import { groupedServices } from "@/components/molecules/packageOptions/utils/groupedServices";
import { filterFirstItems } from "../utils/filterFirstItems";

interface RecommendedPackOrganismProps {
  apiRespData: FullPackageData | null;
  fullDataForJotai: FullPackageData;
  request_uuid: string;
}

export const RecommendedPackOrganism = ({
  apiRespData,
  fullDataForJotai,
  request_uuid,
}: RecommendedPackOrganismProps) => {
  const [startListValue, setStartListValue] = useState(0);
  const [packData, setPackData] = useAtom(packDataStore);
  const [sectionRef, scrollToSection] = useSmoothScroll<HTMLDivElement>();
  const [allServicesInclided, setAllServicesIncluded] = useState(false);
  const allApiServices = useMemo(
    () => apiRespData ? apiRespData.package_services : null,
    [apiRespData]
  );

  const newPackageServices = useMemo(() => {
    if (apiRespData && packData) {
      const hotelIds = packData.package_hotel.hotel_stays.map(
        (item) => item.hotels[0].hotel_id
      );
      return Object?.entries(
        groupedServices(apiRespData?.package_services!, hotelIds)!
      );
    }
  }, [apiRespData, packData]);

  useHandleAllServicesIncluded(newPackageServices!, setAllServicesIncluded);

  useEffect(() => {
    if (fullDataForJotai) {
      setPackData(filterFirstItems(fullDataForJotai, allApiServices)!);
    }
  }, [fullDataForJotai]);

  if (!packData?.package_hotel) {
    return;
  }

  return (
    <GridAtom gap={2}>
      <MainPackageMolecule
        step={1}
        request_uuid={request_uuid}
        onCallBack={() => navigateTo(`/package-details/${request_uuid}`)}
        allServicesInclided={allServicesInclided}
        setStartListValue={(n) => {
          scrollToSection();
          setStartListValue(n);
        }}
      />
      <Box ref={sectionRef} style={{ width: "100%" }}>
        <PackageOptionsMolecule
          packageData={apiRespData!}
          startListValue={startListValue}
          setStartListValue={setStartListValue}
          allApiServices={allApiServices}
        />
      </Box>
    </GridAtom>
  );
};
