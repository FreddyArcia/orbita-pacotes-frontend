import {
  MainPackageMolecule,
  PackageOptionsMolecule,
} from "@/components/molecules";
import { get_availability_flow } from "@/api/packages/filterAndSearch";
import { ApiResponsePackages, FullPackageData } from "@/api/packages/type";
import { GridAtom } from "@/components/atoms";
import { useSmoothScroll } from "@/hooks/useScrolling";
import { useCourier } from "@/lib/CourierContext";
import { searchFormDataStore } from "@/store/packages/searchFormDataAtom";
import { navigateTo } from "@/utils";
import { Box } from "@mui/material";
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
  const [packData, setPackData] = useAtom(packDataStore);
  const [searchFormData] = useAtom(searchFormDataStore);
  const [sectionRef, scrollToSection] = useSmoothScroll<HTMLDivElement>();
  const { setCourier } = useCourier();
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
    setCourier({
      type: "loading",
      isOpen: true,
    });

    if (searchFormData) {
      console.log("[PREV] [get_availability_flow]", searchFormData);
      get_availability_flow(searchFormData)
        .then((response: ApiResponsePackages) => {
          console.info("\n[response] [get_availability_flow]", response);
          if (
            response.status_code === 400 ||
            response.status_code === 401 ||
            response.status_code === 422
          ) {
            setCourier({
              type: "snackbar",
              duration: 7000,
              severity: "warning",
              isOpen: true,
              message: `Não foram encontrados resultados! message: ${response.detail}`,
            });

            navigateTo("/");
          }
          const result = response.data;
          setApiRespData(result as FullPackageData);
        })
        .catch((error) => {
          setCourier({
            type: "snackbar",
            duration: 7000,
            severity: "warning",
            isOpen: true,
            message: `Não foram encontrados resultados! message: ${error}`,
          });

          navigateTo("/");
        })
        .finally(() => {
          setTimeout(() => {
            setCourier({
              type: "loading",
              isOpen: false,
            });
          }, 100);
        });
    }
  }, [searchFormData]);

  if (!packData?.package_hotel) {
    return;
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
