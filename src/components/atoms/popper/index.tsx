import { Fade, Paper, Popper } from "@mui/material";
import "./style.css";
import { ButtonAtom, GridAtom } from "..";
import CloseIcon from "@mui/icons-material/Close";

export interface PopperAtomPropsIt {
  id: string;
  children: React.ReactNode;
  anchorEl: null | HTMLElement;
  setAnchorEl: (anchorEl: null | HTMLElement) => any;
  className?: string;
}

export const PopperAtom = ({
  id,
  children,
  anchorEl,
  setAnchorEl,
  className,
}: PopperAtomPropsIt) => {
  const open = Boolean(anchorEl);
  const newId = open ? id : undefined;
  const handleClosePopper = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(anchorEl ? null : event.currentTarget);
  };
  return (
    <Popper
    className={className}
      id={newId}
      open={open}
      anchorEl={anchorEl}
      disablePortal={false}
      placement="bottom-start"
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
          <Paper className="PopperBox" elevation={5}>
            <GridAtom direction="row" justifyContent="flex-end">
              <ButtonAtom
                style={{
                  padding: 6,
                  width: 32,
                  height: 32,
                  minWidth: "initial",
                  borderRadius: 500,
                  margin: '-10px -10px -24px 0',
                  zIndex: 9,
                  position: 'relative'
                }}
                onClick={handleClosePopper}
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
