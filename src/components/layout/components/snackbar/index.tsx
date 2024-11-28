import { SnackbarAtom } from "@/components/atoms/snackbar";
import { Courier } from "@/lib/CourierContext";

export const SnackBarModal = (snackbarData: Courier) => {
  return (
    <SnackbarAtom
      key={snackbarData.message}
      severity={snackbarData.severity!}
      isOpen={snackbarData.isOpen}
      message={snackbarData.message!}
      onCallBack={(e) => {
        console.info("[SnackbarAtom onCallBack]", e);
      }}
      duration={snackbarData.duration}
    />
  );
};
