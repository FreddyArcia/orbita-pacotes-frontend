import { Courier } from "@/lib/CourierContext";

export const closeDialog = (
  setCourier: (courier: Courier) => void,
  courier: Courier
) => {
  setCourier({
    ...courier,
    isOpen: false,
    type: "dialog",
  });
};
