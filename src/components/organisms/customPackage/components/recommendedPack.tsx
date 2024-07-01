import {
  MainPackageMolecule,
  PackageOptionsMolecule,
} from "@/components/molecules";
import { availability_packages } from "@/api/packages/filterAndSearch";
import { ResponseAvailabilityApi } from "@/api/packages/filterAndSearch/type";
import { BaseResponsePackages, FullPackageData } from "@/api/packages/type";
import { GridAtom } from "@/components/atoms";
import { useSmoothScroll } from "@/hooks/useScrolling";
import { useCourier } from "@/lib/CourierContext";
import { searchFormDataStore } from "@/store/packages/searchFormDataAtom";
import { navigateTo } from "@/utils";
import { Box, CircularProgress } from "@mui/material";
import { useAtom } from "jotai";
import { useEffect, useMemo, useState } from "react";
import useHandleAllServicesIncluded from "../hook/useHandleAllServicesIncluded";
import { packDataStore } from "@/store/packages/packDataAtom";
import { groupedServices } from "@/components/molecules/packageOptions/utils/groupedServices";
import { filterFirstItems } from "../utils/filterFirstItems";
interface RecommendedPackOrganismProps {
  setApiRespData: React.Dispatch<React.SetStateAction<FullPackageData | null>>;
  apiRespData: FullPackageData | null;
  fullDataForJotai: any;
}
export const RecommendedPackOrganism = ({
  apiRespData,
  setApiRespData,
  fullDataForJotai,
}: RecommendedPackOrganismProps) => {
  const [startListValue, setStartListValue] = useState(0);
  const [loading, setLoading] = useState(true);
  const [packData, setPackData] = useAtom(packDataStore);
  const [searchFormData] = useAtom(searchFormDataStore);
  const [sectionRef, scrollToSection] = useSmoothScroll<HTMLDivElement>();
  const { courier, setCourier } = useCourier();
  const [, setAllServicesIncluded] = useState(false);

  const newPackageServices = useMemo(() => {
    if (apiRespData) {
      return Object?.entries(groupedServices(apiRespData?.package_services!)!);
    }
  }, [apiRespData]);

  useHandleAllServicesIncluded(newPackageServices!, setAllServicesIncluded);

  useEffect(() => {
    if (fullDataForJotai) {
      setPackData(filterFirstItems(fullDataForJotai)!);
    }
  }, [fullDataForJotai]);

  useEffect(() => {
    if (searchFormData) {
      availability_packages(searchFormData).then((response: BaseResponsePackages) => {
        if (response.message === "[devmode]") {
          // setCourier({
          //   ...courier,
          //   duration: 7000,
          //   isOpen: true,
          //   message: `${response.message}`,
          // });
        } else if (response.status === 401 || response.status === 422) {
          setCourier({
            ...courier,
            duration: 9000,
            severity: "warning",
            isOpen: true,
            message: `Não foram encontrados resultados! message: ${response.message}`,
          });
          navigateTo("/");
        }
        const result = response.data as ResponseAvailabilityApi;
        setApiRespData(result.result as FullPackageData);
        setLoading(false);
      });
    }
  }, [searchFormData]);
  if (loading || !packData) {
    return (
      <GridAtom justifyContent="center" alignItems="center">
        <CircularProgress />
      </GridAtom>
    );
  }
  return (
    <GridAtom gap={2}>
      <MainPackageMolecule
        step={1}
        onCallBack={() => navigateTo("/package-details")}
        allServicesInclided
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
        />
      </Box>
    </GridAtom>
  );
};
