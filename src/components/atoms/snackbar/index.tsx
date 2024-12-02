import { Alert, Snackbar } from "@mui/material";
import { useEffect, useState } from "react";

interface SnackbarAtomProps {
  isOpen: boolean;
  onCallBack: (event: React.SyntheticEvent | Event) => void;
  message: string;
  title?: string;
  duration?: number;
  severity?: "error" | "info" | "success" | "warning";
}

export const SnackbarAtom = ({
  isOpen,
  onCallBack,
  message,
  duration,
  severity,
  title,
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
      autoHideDuration={duration ?? 9000}
      onClose={handleClose}
    >
      <Alert severity={severity ?? "info"} style={{ maxWidth: 320 }}>
        {title && (
          <span
            style={{
              display: "block",
              fontWeight: 700,
              fontSize: "1.2em",
              lineHeight: "1.1em",
            }}
          >
            {title}
          </span>
        )}
        {message ?? "..."}
      </Alert>
    </Snackbar>
  );
};
