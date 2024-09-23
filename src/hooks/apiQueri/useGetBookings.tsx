import { get_bookings } from "@/api/packages/bookings";
import { GetBookingsData } from "@/api/packages/bookings/type";
import { useCourier } from "@/lib/CourierContext";
import { useState } from "react";

export const useGetBookings = () => {
  const { setCourier } = useCourier();
  const [loading, setLoading] = useState(false);

  const handleGetBookings = async (
    setState?: (value: React.SetStateAction<GetBookingsData[]>) => void
  ): Promise<GetBookingsData[] | []> => {
    setLoading(true);

    const response = await get_bookings()
      .then((response) => {
        if (response) {
          if (response.status_code === 422) {
            setCourier({
              severity: "error",
              type: "snackbar",
              isOpen: true,
              duration: 9000,
              title: "Nenhum dado",
              message:
                "Não existem dados disponíveis neste momento, tente novamente mais tarde!",
            });
            setState!([]);
            return [];
          } else if (response.errorData) {
            setCourier({
              severity: "error",
              type: "snackbar",
              isOpen: true,
              duration: 9000,
              title: response.errorData.name,
              message: response.errorData.body,
            });
            setState!([]);
            return [];
          } else {
            const data = response.data as GetBookingsData[];
            setState!(data);
            return data;
          }
        }
        setState!([]);
        return [];
      })
      .finally(() => {
        setLoading(false);
      });
    return response;
  };
  return { handleGetBookings, loading };
};
