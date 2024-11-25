import { useCourier } from "@/lib/CourierContext";
import { bookingDataStore } from "@/store/packages/booking";
import { packDataStore } from "@/store/packages/packDataAtom";
import { preBookingDataStore } from "@/store/packages/preBooking";
import { useAtom } from "jotai";
import { useEffect, useMemo, useState } from "react";
import { ErrorFrormType, PreDataType } from "../../form/type";
import { useBookingFlow } from "@/hooks/apiQueri/useBookingFlow";
import { delay, navigateTo } from "@/utils";
import { distributionsText } from "@/api/utils";
import useAddGroupFields from "../../form/hook/useAddGroupFields";
import gatewayFieldsData from "../data/gatewayFieldsData.json";
import gatewayFieldsDataDEV from "../data/gatewayFieldsDataDEV.json";
import fieldData from "../data/fieldsData.json";
import fieldDataDEV from "../data/fieldsDataDEV.json";
import { check_booking_reference } from "@/api/tools";
import { groupingFormData } from "../../form/lib/transformData";
import {
  BookingRequirements,
  FormDataBooking,
} from "@/api/packages/bookings/type";

export const useCheckOutSimple = (testFormMode: boolean) => {
  const { setCourier } = useCourier();
  const [, setBookingData] = useAtom(bookingDataStore);
  const [packData] = useAtom(packDataStore);
  const [preBookingData] = useAtom(preBookingDataStore);
  const [error, setError] = useState<ErrorFrormType[] | null>(null);
  const { handleBookingFlow, loading: useLoading } = useBookingFlow();
  const [loading, setLoading] = useState(useLoading);

  useEffect(() => {
    if (!packData ?? !preBookingData) {
      navigateTo("/package-details");
    }
  }, [packData, preBookingData]);

  const quantity = useMemo(() => {
    const availability = packData.package_search?.availability_request;
    if (!availability) {
      return 0;
    }
    return distributionsText(
      availability.distributions.length,
      [availability.distributions.reduce((sum, item) => sum + item.adults, 0)],
      [availability.distributions.reduce((sum, item) => sum + item.children, 0)]
    ).quantity;
  }, [packData.package_search?.availability_request]);

  const extendedGroupsFields = useAddGroupFields({
    groupsFields: testFormMode ? fieldDataDEV : fieldData,
    quantity,
    newData: testFormMode ? gatewayFieldsDataDEV : gatewayFieldsData,
  });

  const validateRef = async (value: string) => {
    const response = await check_booking_reference(value as string);
    const data = response.data as boolean;
    if (!data) {
      return {
        groupId: 1,
        fieldId: 1,
        fieldName: "agency_ref",
        errorMessage: `O referência já está a ser utilizada!!`,
      };
    }
    return null;
  };

  const handleSendData = (data: PreDataType) => {
    setError(null);
    setCourier({
      type: "loading",
      isOpen: true,
    });
    const groupingData = groupingFormData(data);
    validateRef(groupingData.agency_data[0].ref)
      .then((error) => {
        if (error) {
          setError([error]);
        } else {
          setError(null);
          const prevData: BookingRequirements = {
            data: {
              provider: packData.package_search?.package_details.provider!,
              form_data: groupingData as Partial<FormDataBooking>,
              request_uuid: preBookingData.request_uuid,
              token: preBookingData.prebooking_standard_data.token,
            },
          };
          handleBookingFlow(prevData, setBookingData);
        }
      })
      .finally(() => {
        delay(2000).then(() => {
          setCourier({
            type: "loading",
            isOpen: false,
          });
          setLoading(false);
        });
      });
  };

  return { extendedGroupsFields, handleSendData, loading, error };
};
