import { Alert, Snackbar } from "@mui/material";
import { useEffect, useState } from "react";

interface SnackbarAtomProps {
  isOpen: boolean;
  onCallBack: (event: React.SyntheticEvent | Event) => void;
  message: string;
  duration?: number;
  severity?: "error" | "info" | "success" | "warning";
}

export const SnackbarAtom = ({
  isOpen,
  onCallBack,
  message,
  duration,
  severity,
}: SnackbarAtomProps) => {
  const [open, setOpen] = useState(isOpen);

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }
    onCallBack(event);
    setOpen(false);
  };

  useEffect(() => {
    setOpen(isOpen);
  }, [isOpen]);

  return (
    <Snackbar
      anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      open={open}
      autoHideDuration={duration ?? 7000}
      onClose={handleClose}
    >
      <Alert severity={severity ?? "info"} >{message}</Alert>
    </Snackbar>
  );
};
