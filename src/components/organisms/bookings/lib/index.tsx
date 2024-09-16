import { get_bookings } from "@/api/packages/bookings";
import { GetBookingsData } from "@/api/packages/bookings/type";
import { Courier } from "@/lib/CourierContext";

export const optimizerOptions = [
  { option: "ON", value: "on" },
  { option: "OFF", value: "off" },
];
export const stateOptions = [
  { option: "Ativo", value: "active" },
  { option: "Cancelado", value: "canceled" },
  { option: "Arquivado", value: "archived" },
];

export const handleGetBookings = async (
  setCourier: (courier: Courier) => void,
  setGridData: React.Dispatch<React.SetStateAction<GetBookingsData[]>>
) => {
  await get_bookings().then((response) => {
    if (response.status_code === 422) {
      console.error("[error] [get_bookings]", response);
      setGridData([]);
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
      console.error("[error] [get_bookings]", response);
      setGridData([]);
      setCourier({
        severity: "error",
        type: "snackbar",
        isOpen: true,
        duration: 9000,
        title: response.errorData.name,
        message: response.errorData.body,
      });
    } else {
      setGridData(response.data as GetBookingsData[]);
    }
  });
};