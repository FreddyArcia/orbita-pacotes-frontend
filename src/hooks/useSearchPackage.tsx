import { availability_flow } from "@/api/packages/filterAndSearch";
import {
  AvailabilityFlowResponse,
  FormDataToSeach,
} from "@/api/packages/filterAndSearch/type";
import { FullPackageData } from "@/api/packages/type";
import { useCourier } from "@/lib/CourierContext";
import { navigateTo } from "@/utils";

export const useSearchPackage = () => {
  const { setCourier } = useCourier();
  const handleSearchPackage = async ({
    data,
    collection_uuid,
    request_uuid,
  }: {
    data?: FormDataToSeach;
    collection_uuid?: string;
    request_uuid?: string;
  }) => {
    setCourier({
      type: "loading",
      isOpen: true,
    });

    const response = await availability_flow({
      data: data,
      request_uuid: request_uuid,
      collection_uuid: collection_uuid,
    })
      .then((response) => {
        if (response) {
          const fullPackageData = response.data as FullPackageData;
          const data = response.data as AvailabilityFlowResponse;
          if (data.request_uuid && !fullPackageData.uuid_id) {
            navigateTo(`custom-package/${data.request_uuid}`);
          }
          return data as AvailabilityFlowResponse | FullPackageData;
        }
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
