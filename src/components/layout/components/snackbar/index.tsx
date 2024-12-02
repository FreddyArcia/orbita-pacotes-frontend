import { SnackbarAtom } from "@/components/atoms/snackbar";
import { Courier } from "@/lib/CourierContext";

export const SnackBarModal = (snackbarData: Courier) => {
  return (
    <SnackbarAtom
      key={snackbarData.message}
      severity={snackbarData.severity!}
      title={snackbarData.title}
      isOpen={snackbarData.isOpen}
      message={snackbarData.message!}
      onCallBack={() => {}}
      duration={snackbarData.duration}
    />
  );
};
