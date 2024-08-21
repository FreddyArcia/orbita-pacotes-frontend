import {
  AlertColor,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import TitleAtom from "../title";
import ButtonAtom from "../button";
import "./style.css";
import { GridAtom } from "..";
import useWindowSize from "@/hooks/useWindowSize";

type DialogAtomType = {
  isDialogOpen: boolean;
  type: AlertColor | string;
  title: string;
  onCallBack: (instruction: string) => void;
  description: React.ReactNode;
  actionDialog: React.ReactNode;
  size: 'big' | 'regular' | 'small'
};

export const DialogAtom = ({
  isDialogOpen,
  type,
  title,
  description,
  onCallBack,
  actionDialog,
  size,
}: DialogAtomType) => {
  const { width } = useWindowSize();

  if(!isDialogOpen) return;

  return (
    <Dialog
      open={isDialogOpen}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      className={`dialogAtom ${size ?? 'regular'}`}
    >
      <GridAtom
        gap={1}
        style={{
          width: "100%",
          padding: width >= 768 ? "32px 40px" : "24px 24px",
        }}
        className="dialogAtomBox"
      >
        <DialogTitle id="alert-dialog-title" className="dialogAtomTitle">
          <TitleAtom
            type="span"
            className={`${type && "error"}`}
            style={{ fontSize: 24, fontWeight: 700 }}
          >
            {title}
          </TitleAtom>
        </DialogTitle>
        <GridAtom
          gap={5}
          style={{ width: "100%" }}
          className="dialogAtomContent"
        >
          <DialogContent>{description}</DialogContent>
          {type === "error" ? (
            <DialogActions style={{ width: "100%" }}>
              <GridAtom gap={1} direction="row" justifyContent="flex-end">
                <ButtonAtom
                  variant="outlined"
                  onClick={() => {
                    onCallBack("try_again");
                  }}
                  className="linkStyle"
                >
                  Tentar novamente
                </ButtonAtom>
              </GridAtom>
            </DialogActions>
          ) : (
            actionDialog && (
              <DialogActions style={{ width: "100%" }}>
                {actionDialog}
              </DialogActions>
            )
          )}
        </GridAtom>
      </GridAtom>
    </Dialog>
  );
};

export default DialogAtom;
