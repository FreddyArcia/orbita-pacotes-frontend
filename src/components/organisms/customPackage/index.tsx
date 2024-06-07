import {
  GridAtom,
  DividingLineAtom,
  ContainerAtom,
  TitleAtom,
  ButtonAtom,
} from "../../atoms";
import {
  PackageOptionsMolecule,
  MainPackageMolecule,
  SearchDetailsMolecule,
} from "../../molecules";
import { useEffect, useMemo, useState } from "react";
import { CircularProgress } from "@mui/material";
import { useAtom } from "jotai";
import { packDataStore } from "../../../store/packages/packDataAtom";
import { filterFirstItems } from "./utils/filterFirstItems";
import {
  FullPackageData,
  PackageServices,
  ResponseAvailabilityApi,
} from "@/api/packages/type";
import { searchFormDataStore } from "@/store/packages/searchFormDataAtom";
import { navigateTo } from "@/utils";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import { availability_packages } from "@/api/packages/filterAndSearch";
import { BaseResponseOP } from "@/api/packages/filterAndSearch/type";
import { groupedServices } from "@/components/molecules/packageOptions/utils/groupedServices";
import { useCourier } from "@/lib/CourierContext";

export const CustomPackageOrganisms = () => {
  const { setCourier } = useCourier();
  const [searchFormData] = useAtom(searchFormDataStore);
  const [packData, setPackData] = useAtom(packDataStore);
  const [loading, setLoading] = useState(true);
  const [apiResponseData, setApiResponseData] =
    useState<FullPackageData | null>(null);
  const [allServicesInclided, setAllServicesInclided] = useState(false);
  const fullDataForJotai = useMemo(() => {
    if (apiResponseData) {
      return JSON.parse(JSON.stringify(apiResponseData));
    }
  }, [apiResponseData]);

  const newPackageServices = useMemo(() => {
    if (apiResponseData) {
      return Object?.entries(
        groupedServices(apiResponseData?.package_services!)!
      );
    }
  }, [apiResponseData]);
  const handleAllServicesInclided = () => {
    newPackageServices?.map((services: [string, PackageServices[]]) => {
      const newData = services[1] as PackageServices[];
      const filterData: PackageServices[] = newData.filter(
        (item) => item.option_type != "included"
      );
      if (filterData.length === 0) {
        return !allServicesInclided ?? setAllServicesInclided(true);
      }
    });
  };

  useEffect(() => {
    if (fullDataForJotai) {
      handleAllServicesInclided();
      setPackData(filterFirstItems(fullDataForJotai)!);
    }
  }, [fullDataForJotai]);

  useEffect(() => {
    if (searchFormData) {
      availability_packages(searchFormData).then((response: BaseResponseOP) => {
        if (response.message === "[devmode]") {
          setCourier({
            severity: 'info',
            isOpen: true,
            message: `${response.message}`,
            duration: 6000,
            type: "snackbar",
          });
        } else if (response.status === 401 || response.status === 422) {
          setCourier({
            severity: 'warning',
            isOpen: true,
            message: `Não foram encontrados resultados! message: ${response.message}`,
            duration: 9000,
            type: "snackbar",
          });
          navigateTo("/")
        }
        const result = response.data as ResponseAvailabilityApi;
        setApiResponseData(result.result as FullPackageData);
        setLoading(false);
      });
    }
  }, [searchFormData]);

  const HandleGoBack = () => {
    return (
      <ButtonAtom
        style={{ padding: 0, border: "none", minWidth: 0, color: "#171F23" }}
        variant="outlined"
        className="linkStyle"
        onClick={() => navigateTo("/")}
      >
        <ArrowBackRoundedIcon />
      </ButtonAtom>
    );
  };

  if (loading || !fullDataForJotai || !packData) {
    return (
      <GridAtom justifyContent="center" alignItems="center">
        <CircularProgress />
      </GridAtom>
    );
  }

  return (
    <ContainerAtom>
      <GridAtom gap={6} p={2} p_xs={1}>
        <GridAtom>
          <TitleAtom startIcon={<HandleGoBack />} type="h1">
            Resultados de pesquisa
          </TitleAtom>
        </GridAtom>

        <SearchDetailsMolecule data={fullDataForJotai.package_search} />

        <DividingLineAtom orientation="h" />

        <GridAtom gap={2}>
          <MainPackageMolecule
            step={1}
            onCallBack={() => navigateTo("/package-details")}
            allServicesInclided
          />
          <PackageOptionsMolecule packageData={apiResponseData!} />
        </GridAtom>
      </GridAtom>
    </ContainerAtom>
  );
};

export default CustomPackageOrganisms;
