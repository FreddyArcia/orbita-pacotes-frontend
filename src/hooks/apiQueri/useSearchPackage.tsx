import { availability_flow } from "@/api/packages/filterAndSearch";
import {
  AvailabilityFlowResponse,
  FormDataToSeach,
} from "@/api/packages/filterAndSearch/type";
import { FullPackageData } from "@/api/packages/type";
import { useCourier } from "@/lib/CourierContext";
// import { navigateTo } from "@/utils";

interface HandleSearchPackageProps {
  data?: FormDataToSeach;
  collection_uuid?: string;
  request_uuid?: string;
}

export const useSearchPackage = () => {
  const { setCourier } = useCourier();

  const handleSearchPackage = async (
    props: HandleSearchPackageProps
  ): Promise<AvailabilityFlowResponse | FullPackageData | null> => {
    setCourier({
      type: "loading",
      isOpen: true,
    });
    console.log('[useSearchPackage]')
    try {
      const response = await availability_flow({ ...props });

      if (!response) return null;

      if (response.status_code.toString().startsWith("50")) {
        setCourier({
          type: "snackbar",
          isOpen: true,
          severity: "error",
          title: `Error: ${response.status_code}`,
          message: response.detail,
        });
        return null;
      }

      const fullPackageData = response.data as FullPackageData;
      const data = response.data as AvailabilityFlowResponse | undefined;

      if (data && data.request_uuid && !fullPackageData.uuid_id) {
        console.log('data && data.request_uuid && !fullPackageData.uuid_id')
        // navigateTo(`/custom-package/${data.request_uuid}`);
        // navigateTo(`/`);
      }

      return data as AvailabilityFlowResponse | FullPackageData;
    } catch (error) {
      console.error(error);

      setCourier({
        type: "snackbar",
        isOpen: true,
        duration: 7000,
        severity: "error",
        message: JSON.stringify(error),
      });

      return null;
    } finally {
      setTimeout(() => {
        setCourier({
          isOpen: false,
          type: "loading",
        });
      }, 500);
    }
  };
  return { handleSearchPackage };
};
