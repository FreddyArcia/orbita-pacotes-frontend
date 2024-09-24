import { ButtonAtom, GridAtom } from "@/components/atoms";
import { Alert, Grid } from "@mui/material";
import { useEffect, useState } from "react";
import { validateFields } from "../lib/validateFields";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { GroupFields, PreDataType } from "../type";
import { scrollToTop } from "@/utils";
interface ActionsFormProps {
  error: boolean | null;
  refreshPage?: () => void;
  goBack?: () => void;
  onCallBack: () => void;
  formData: PreDataType;
  groupsFields: GroupFields[];
  externalApproval: boolean;
  actionBtnLabel: string;
}

export const FormActions = ({
  error,
  formData,
  refreshPage,
  goBack,
  onCallBack,
  groupsFields,
  actionBtnLabel,
  externalApproval,
}: ActionsFormProps) => {
  const [cantContinue, setCantContinue] = useState(false);

  const handleValidateFields = async (externalValidation: boolean) => {
    const response = await validateFields(
      groupsFields,
      formData,
      externalValidation
    ).then((validate) => {
      console.log("validateFields validate", validate, externalValidation);
      const value = !externalApproval || !!validate;
      setCantContinue(value);
      return value
    });
    return response
  };

  useEffect(() => {
    handleValidateFields(false);
  }, [formData, groupsFields, externalApproval]);

  return (
    <GridAtom>
      <GridAtom direction="row" justifyContent="flex-end">
        <Grid item p={1}>
          {error && (
            <Alert
              severity="error"
              style={{
                border: "1px solid #d32f2f28",
                pointerEvents: "none",
              }}
            >
              ** Os campos marcados com um asterisco vermelho (*) são
              obrigatórios para continuar.
            </Alert>
          )}
        </Grid>
        {goBack && (
          <Grid item p={1}>
            <ButtonAtom
              onClick={() => {
                goBack();
              }}
              variant="outlined"
              className="linkStyle"
              startIcon={<ArrowBackIosNewRoundedIcon />}
            >
              Voltar
            </ButtonAtom>
          </Grid>
        )}
        {refreshPage && (
          <Grid item p={1}>
            <ButtonAtom
              onClick={() => {
                refreshPage();
              }}
              variant="outlined"
            >
              Limpar Formulário
            </ButtonAtom>
          </Grid>
        )}
        <Grid p={1}>
          <ButtonAtom
            disabled={cantContinue}
            onClick={() => {
              handleValidateFields(true).then((response) => {
                console.log('ButtonAtom handleValidateFields',response)
                if (!response) {
                  onCallBack();
                } else {
                  scrollToTop();
                }
              });
            }}
          >
            {actionBtnLabel}
          </ButtonAtom>
        </Grid>
      </GridAtom>
    </GridAtom>
  );
};
