import { preBooking_flow } from "@/api/packages/bookings";
import { PreBookingResponse } from "@/api/packages/bookings/type";
// import { calculate_final_prices } from "@/api/packages/filterAndSearch";
import { useCourier } from "@/lib/CourierContext";
import { packDataStore } from "@/store/packages/packDataAtom";
import { preBookingDataStore } from "@/store/packages/preBooking";
import { navigateTo } from "@/utils";
import { useAtom } from "jotai";
import { useEffect, useMemo, useRef, useState } from "react";

export const usePackPriceDetail = () => {
  const { setCourier } = useCourier();
  const [packData, _setPackData] = useAtom(packDataStore);
  const [preBookingData, setPreBookingData] = useAtom(preBookingDataStore);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const hasFetchedRef = useRef(false);

  const packDetails = useMemo(() => {
    if (preBookingData) {
      return preBookingData.prebooking_standard_data?.package_details;
    }
  }, [preBookingData]);

  const fetchPackageDetails = async () => {
    try {
      setLoading(true);
      setError(false);
      if (
        !packData ||
        !packData.package_search ||
        !packData.package_search?.provider
      )
        return null;

      const { package_search, uuid_id, request_uuid, ...standardData } =
        packData;

      const response = await preBooking_flow({
        provider: packData.package_search?.provider!,
        request_uuid: packData.uuid_id!,
        data: { ...standardData },
      });

      if (response.status_code.toString().startsWith("50")) {
        setCourier({
          type: "snackbar",
          isOpen: true,
          severity: "error",
          title: `Error: ${response.status_code}`,
          message: response.detail,
        });
        setInterval(() => {
          navigateTo(`/custom-package/${request_uuid}`);
        }, 500);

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
