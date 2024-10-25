import { Fade, Paper, Popper, PopperPlacementType } from "@mui/material";
import "./style.css";
import { ButtonAtom, GridAtom } from "..";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useRef } from "react";

export interface PopperAtomPropsIt {
  id: string;
  children: React.ReactNode;
  anchorEl: null | HTMLElement;
  className?: string;
  closeOnClickOutside?: boolean;
  placement?: PopperPlacementType;
  setAnchorEl: (anchorEl: null | HTMLElement) => any;
}

export const PopperAtom = ({
  id,
  children,
  anchorEl,
  className,
  placement,
  closeOnClickOutside = false,
  setAnchorEl,
}: PopperAtomPropsIt) => {
  const open = Boolean(anchorEl);
  const newId = open ? id : undefined;

  const popperRef = useRef<HTMLDivElement | null>(null); // Referencia al Popper

  const handleClosePopper = () => {
    setAnchorEl(null);
  };

  const handleClickOutside = (event: MouseEvent) => {
    // Si closeOnClickOutside es true, comprobamos si el clic fue fuera del Popper y del anchorEl
    if (
      closeOnClickOutside &&
      popperRef.current &&
      !popperRef.current.contains(event.target as Node) &&
      anchorEl &&
      !anchorEl.contains(event.target as Node)
    ) {
      handleClosePopper();
    }
  };

  useEffect(() => {
    if (open && closeOnClickOutside) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [anchorEl, open, closeOnClickOutside]);

  return (
    <Popper
      className={className}
      id={newId}
      open={open}
      anchorEl={anchorEl}
      disablePortal={false}
      placement={placement ?? "bottom-start"}
      transition
      modifiers={[
        {
          name: "flip",
          enabled: true,
          options: {
            altBoundary: true,
            rootBoundary: "document",
            padding: 8,
          },
        },
        {
          name: "preventOverflow",
          enabled: true,
          options: {
            altAxis: true,
            altBoundary: true,
            tether: true,
            rootBoundary: "document",
            padding: 8,
          },
        },
      ]}
    >
      {({ TransitionProps }) => (
        <Fade {...TransitionProps}>
          <Paper
            className="PopperBox"
            elevation={5}
            ref={popperRef} // Asignamos la referencia al Paper que contiene el Popper
          >
            <GridAtom direction="row" justifyContent="flex-end">
              <ButtonAtom
                style={{
                  padding: 6,
                  width: 36,
                  height: 36,
                  minWidth: "initial",
                  borderRadius: 500,
                  margin: "-10px -10px -24px 0",
                  zIndex: 9,
                  position: "relative",
                }}
                onClick={() => handleClosePopper()}
              >
                <CloseIcon style={{ width: "100%" }} />
              </ButtonAtom>
            </GridAtom>
            {children}
          </Paper>
        </Fade>
      )}
    </Popper>
  );
};
