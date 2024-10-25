import { Courier } from "@/lib/CourierContext";

export const showSnackbar = (
  setCourier: (courier: Courier) => void,
  courier: Courier,
  message: string
) => {
  setTimeout(() => {
    setCourier({
      ...courier,
      isOpen: true,
      duration: 3000,
      type: "snackbar",
      severity: "success",
      message,
    });
  }, 100);
};
