import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";
import TitleAtom from "../title";
import ButtonAtom from "../button";
import "./style.css";
import { GridAtom } from "..";

type DialogAtomType = {
  isDialogOpen: boolean;
  setIsDialogOpen: any;
  type: string;
  title: string;
  description: any;

  ctaLabel1?: string;
  ctaLabel2?: string;
  callBackGoBack: () => void;
  callBackGoTryAgain: () => void;
  callBackContinue: () => void;
};

export const DialogAtom = ({
  isDialogOpen,
  setIsDialogOpen,
  type,
  title,
  description,
  ctaLabel1,
  ctaLabel2,
  callBackGoBack,
  callBackGoTryAgain,
  callBackContinue,
}: DialogAtomType) => {
  const handleCloseDialog = () => {
    setIsDialogOpen(false);
  };
  const handleGoBack = () => {
    callBackGoBack();
    handleCloseDialog();
  };
  const handleGoTryAgain = () => {
    callBackGoTryAgain();
    handleCloseDialog();
  };
  const handleGoToResult = () => {
    callBackContinue();
    handleCloseDialog();
  };

  return (
    <Dialog
      open={isDialogOpen}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      className="dialogAtom"
    >
      <GridAtom gap={1}>
        <DialogTitle id="alert-dialog-title">
          <TitleAtom
            type="span"
            className={`${type && "error"}`}
            style={{ fontSize: 24, fontWeight: 700 }}
          >
            {title}
          </TitleAtom>
        </DialogTitle>
        <GridAtom gap={5}>
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
              {description}
            </DialogContentText>
          </DialogContent>
          {type === "error" ? (
            <DialogActions style={{ width: "100%" }}>
              <GridAtom gap={1} direction="row" justifyContent="flex-end">
                <ButtonAtom
                  variant="outlined"
                  onClick={handleGoTryAgain}
                  className="linkStyle"
                >
                  Tentar novamente
                </ButtonAtom>
              </GridAtom>
            </DialogActions>
          ) : (
            <DialogActions style={{ width: "100%" }}>
              <GridAtom gap={1} direction="row" justifyContent="flex-end">
                {type == "info" && ctaLabel2 && (
                  <ButtonAtom
                    variant="outlined"
                    onClick={handleGoBack}
                    className="linkStyle"
                  >
                    {ctaLabel2 ?? "Cancelar"}
                  </ButtonAtom>
                )}
                <ButtonAtom onClick={handleGoToResult}>
                  {ctaLabel1 ?? "Continuar"}
                </ButtonAtom>
              </GridAtom>
            </DialogActions>
          )}
        </GridAtom>
      </GridAtom>
    </Dialog>
  );
};

export default DialogAtom;
