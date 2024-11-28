import { availability_flow } from "@/api/packages/filterAndSearch";
import {
  AvailabilityFlowResponse,
  FormDataToSeach,
} from "@/api/packages/filterAndSearch/type";
import { FullPackageData } from "@/api/packages/type";
import { useCourier } from "@/lib/CourierContext";
import { navigateTo } from "@/utils";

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

    const response = await availability_flow({ ...props })
      .then((response) => {
        if (!response) return null;
        if (!!response.errorData || response.status_code === 503) {
          setCourier({
            type: "snackbar",
            isOpen: true,
            duration: 7000,
            severity: "error",
            message: response.detail,
          });
          return null;
        }

        const fullPackageData = response.data as FullPackageData;
        const data = response.data as AvailabilityFlowResponse;
        if (data.request_uuid && !fullPackageData.uuid_id) {
          navigateTo(`custom-package/${data.request_uuid}`);
        }
        return data as AvailabilityFlowResponse | FullPackageData;
      })
      .catch((error) => {
        console.error(error);
        setCourier({
          type: "snackbar",
          isOpen: true,
          duration: 7000,
          severity: "error",
          message: error,
        });
        return null;
      })
      .finally(() => {
        setCourier({
          type: "loading",
          isOpen: false,
        });
      });
    return response;
  };
  return { handleSearchPackage };
};
