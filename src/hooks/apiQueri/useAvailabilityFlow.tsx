import { availability_flow } from "@/api/packages/filterAndSearch";
import {
  AvailabilityFlowResponse,
  FullAvailabilityRequest,
} from "@/api/packages/filterAndSearch/type";
import { FullPackageData, ResponsePackagesData } from "@/api/packages/type";
import { useCourier } from "@/lib/CourierContext";
import { useState } from "react";
export type ErrorType = {
  error: boolean;
  title: string;
  message: string;
};
export const useAvailabilityFlow = () => {
  const { setCourier } = useCourier();

  const [loging, setLoging] = useState(false);
  const [error, setError] = useState<{ title: string; message: string } | null>(
    null
  );
  const [avResponse, setAvResponse] = useState<
    FullPackageData | AvailabilityFlowResponse | null
  >(null);

  const fetchAvailability = async ({request_uuid, package_search}:{
    request_uuid?: string,
    package_search?: FullAvailabilityRequest
  }): Promise<ResponsePackagesData | ErrorType | null> => {
    console.log('[useAvailabilityFlow]')
    try {
      setLoging(true);
      const response = await availability_flow({
        request_uuid: request_uuid,
        data: package_search?.availability_request,
      });
      if (!response) return null;
      if (response.status_code.toString().startsWith("50")) {
        const newError = {
          error: true,
          title: `Error: ${response.status_code}`,
          message: response.detail,
        };
        setError(newError);
        setCourier({
          type: "snackbar",
          isOpen: true,
          severity: "error",
          ...newError,
        });
        return newError;
      }

      setAvResponse(
        response.data! as FullPackageData | AvailabilityFlowResponse
      );
      return response.data as ResponsePackagesData;
    } catch (error) {
      const newError = {
        error: true,
        title: `Error`,
        message: String(error),
      };
      console.error(error);
      return newError;
    } finally {
      setLoging(false);
    }
  };

  return { fetchAvailability, avResponse, loging, error };
};
