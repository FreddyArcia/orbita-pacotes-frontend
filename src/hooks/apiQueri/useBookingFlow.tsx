import { booking_flow } from "@/api/packages/bookings";
import {
  BookingRequirements,
  BookingResponse,
} from "@/api/packages/bookings/type";
import { useCourier } from "@/lib/CourierContext";
import { navigateTo } from "@/utils";
import { SetStateAction, useState } from "react";

export const useBookingFlow = () => {
  const { setCourier } = useCourier();
  const [loading, setLoading] = useState(false);

  const handleBookingFlow = async (
    prevData: BookingRequirements,
    setState?: (args_0: SetStateAction<BookingResponse>) => void
  ): Promise<BookingResponse | null> => {
    setLoading(true);

    const response = await booking_flow(prevData)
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

          return null;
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

          return null;
        } else {
          console.log("[response] [booking_flow]", response);
          setCourier({
            severity: "success",
            type: "snackbar",
            isOpen: true,
            duration: 9000,
            message: "A Reserva foi efectuada com sucesso!",
          });
          setState!(response.data as BookingResponse);
          setTimeout(() => {
            navigateTo("check_out/sales_receipt");
          }, 400);

          return response.data as BookingResponse;
        }
      })
      .catch((error) => {
        console.error("[error] [booking_flow]", error);
        return null;
      })
      .finally(() => {
        setTimeout(() => {
          setCourier({
            type: "loading",
            isOpen: false,
          });
        }, 100);
        setLoading(false)
      });

    return response;
  };
  return { handleBookingFlow, loading };
};
