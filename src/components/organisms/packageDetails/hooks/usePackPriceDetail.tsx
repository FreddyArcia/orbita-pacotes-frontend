import { preBooking_flow } from "@/api/packages/bookings";
import { PreBookingResponse } from "@/api/packages/bookings/type";
import { AvailabilityFlowResponse } from "@/api/packages/filterAndSearch/type";
import {
  ErrorType,
  useAvailabilityFlow,
} from "@/hooks/apiQueri/useAvailabilityFlow";
import { useCourier } from "@/lib/CourierContext";
import { packDataStore } from "@/store/packages/packDataAtom";
import { preBookingDataStore } from "@/store/packages/preBooking";
import { navigateTo } from "@/utils";
import { useAtom } from "jotai";
import { useEffect, useMemo, useRef, useState } from "react";

export const usePackPriceDetail = () => {
  const { setCourier } = useCourier();
  const [packData] = useAtom(packDataStore);
  const [preBookingData, setPreBookingData] = useAtom(preBookingDataStore);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const hasFetchedRef = useRef(false);

  const { fetchAvailability } = useAvailabilityFlow();

  const packDetails = useMemo(() => {
    if (preBookingData) {
      return preBookingData.prebooking_standard_data?.package_details;
    }
  }, [preBookingData]);

  const fetchPackageDetails = async () => {
    try {
      setLoading(true);
      setError(false);
      setCourier({
        type: "loading",
        isOpen: true,
      });
      if (
        !packData ||
        !packData.package_search ||
        !packData.package_search?.provider
      )
        return null;

      const { package_search, uuid_id, request_uuid, ...standardData } =
        packData;

      const response = await preBooking_flow({
        provider: packData.package_search?.provider ?? "",
        request_uuid: packData.uuid_id!,
        data: { ...standardData },
      });

      if (response.status_code.toString().startsWith("50")) {
        console.log("El PreBooking Fallo");
        setCourier({
          type: "snackbar",
          isOpen: true,
          severity: "error",
          title: `Error: ${response.status_code}`,
          message: response.detail,
        });
        console.log("Iniciamos una nueva busqueda");

        const newSearch = await fetchAvailability({
          package_search: packData.package_search,
        });
        if (!newSearch) {
          console.log("La busqueda Fallo");

          navigateTo("/estimator");
          return null;
        }
        const errorSearch = newSearch as ErrorType;
        if (errorSearch.error) {
          console.log("La busqueda Fallo");

          navigateTo("/estimator");
          return null;
        }

        const newRequest = newSearch as AvailabilityFlowResponse;

        console.log(
          "Busqueda realizada, vamos a custom-package con Nuevo UUID",
          { newRequestUUID: newRequest.request_uuid }
        );
        
        navigateTo(`/custom-package/${newRequest.request_uuid}`);

        return null;
      }

      if (!response || !response.data) return null;
      const newPackageDetails = response.data as PreBookingResponse;

      setPreBookingData(response.data as PreBookingResponse);
      return newPackageDetails;
    } catch (error) {
      setError(true);
      console.error(error);
    } finally {
      setLoading(false);
      setCourier({
        type: "loading",
        isOpen: false,
      });
    }
  };

  useEffect(() => {
    if (!hasFetchedRef.current) {
      hasFetchedRef.current = true;
      fetchPackageDetails();
    }
  }, []);

  return { packDetails, loading, error };
};
