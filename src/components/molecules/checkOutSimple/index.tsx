import { ButtonAtom, GridAtom, InputCheckBoxAtom } from "@/components/atoms";
import useAddGroupFields from "../form/hook/useAddGroupFields";
import gatewayFieldsData from "./data/gatewayFieldsData.json";
import gatewayFieldsDataDEV from "./data/gatewayFieldsDataDEV.json";
import fieldData from "./data/fieldsData.json";
import fieldDataDEV from "./data/fieldsDataDEV.json";
import { groupingFormData } from "../form/lib/transformData";
import { PreDataType } from "../form/type";
import { ExtraInfo } from "../extraInfo";
//import { navigateTo } from "@/utils";
import { FormModule } from "../form";
import { useEffect, useMemo, useState } from "react";
import "./style.css";

import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { distributionsText } from "@/api/utils";
import { preBookingDataStore } from "@/store/packages/preBooking";
import { booking_flow } from "@/api/packages/bookings";
import {
  BookingRequirements,
  BookingResponse,
} from "@/api/packages/bookings/type";
import { useCourier } from "@/lib/CourierContext";
import { navigateTo } from "@/utils";
import { bookingDataStore } from "@/store/packages/booking";

export const CheckOutSimpleMolecule = () => {
  const { setCourier } = useCourier();
  const [, setBookingData] = useAtom(bookingDataStore);
  const [packData] = useAtom(packDataStore);
  const [preBookingData] = useAtom(preBookingDataStore);
  const [testFormMode, setTestFormMode] = useState(false);

  useEffect(() => {
    if (!packData ?? !preBookingData) {
      navigateTo("/custom-package");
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

  const keys = ["tax_information"];

  const [i_reed, setI_reed] = useState<boolean>(false);

  const extendedGroupsFields = useAddGroupFields({
    groupsFields: testFormMode ? fieldDataDEV : fieldData,
    quantity,
    newData: testFormMode ? gatewayFieldsDataDEV : gatewayFieldsData,
  });
  const handleSendData = (data: PreDataType) => {
    setCourier({
      type: "loading",
      isOpen: true,
    });
    const groupingData = groupingFormData(data);

    const prevData: BookingRequirements = {
      data: {
        provider: packData.package_search?.package_details.provider!,
        form_data: groupingData,
        request_uuid: preBookingData.request_uuid,
      },
    };
    console.log("[PREV] [booking_flow]", prevData.data);
    
    booking_flow(prevData)
      .then((response) => {
        if (response.status_code === 422) {
          console.error("[error] [Booking_flow]", response);
          setCourier({
            severity: "error",
            type: "snackbar",
            isOpen: true,
            duration: 9000,
            title: "Nenhum dado",
            message:
              "Não existem dados disponíveis neste momento, tente novamente mais tarde!",
          });
        } else if (response.errorData) {
          console.error("[error] [Booking_flow]", response);
          setCourier({
            severity: "error",
            type: "snackbar",
            isOpen: true,
            duration: 9000,
            title: response.errorData.name,
            message: response.errorData.body,
          });
        } else {
          console.log("[response] [booking_flow]", response);
          setCourier({
            severity: "success",
            type: "snackbar",
            isOpen: true,
            duration: 9000,
            message: "A Reserva foi efectuada com sucesso!",
          });
          setBookingData(response.data as BookingResponse);
          setTimeout(() => {
            navigateTo("check_out/sales_receipt");
          }, 400);
        }
      })
      .catch((error) => {
        console.error("[error] [booking_flow]", error);
      })
      .finally(() => {
        setTimeout(() => {
          setCourier({
            type: "loading",
            isOpen: false,
          });
        }, 100);
      });
  };

  return (
    <GridAtom gap={6}>
      <ButtonAtom onClick={() => setTestFormMode(!testFormMode)} variant={testFormMode ? 'contained' : 'outlined'}>
        {testFormMode ? "Delete" : "Add"} Test Data
      </ButtonAtom>
      <FormModule
        actionBtnLabel="Finalizar Reserva"
        externalApproval={i_reed}
        additionalFields={
          <InputCheckBoxAtom
            id={"1000_i_reed_1"}
            name={"i_reed"}
            options={[
              {
                option: "Li e concordo com as condições de cancelamento",
                value: "i_reed",
              },
            ]}
            onChangeCallback={(value) => {
              // console.log("[CheckOutSimpleMolecule] [value]", value.i_reed);
              setI_reed(Boolean(value.i_reed));
            }}
          />
        }
        groupsFields={extendedGroupsFields}
        keysList={keys}
        info={<ExtraInfo data={preBookingData.prebooking_standard_data} />}
        onCallBack={handleSendData}
      />
    </GridAtom>
  );
};
