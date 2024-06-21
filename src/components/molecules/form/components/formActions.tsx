import { ButtonAtom, GridAtom } from "@/components/atoms";
import { Alert, Grid } from "@mui/material";
import { useMemo } from "react";
import { validateFields } from "../lib/validateFields";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { GroupFields, PreDataType } from "../type";
interface ActionsFormProps {
  error: boolean | null;
  refreshPage?: () => void;
  goBack?: () => void;
  onCallBack: () => void;
  formData: PreDataType;
  groupsFields: GroupFields[];
}

export const FormActions = ({
  error,
  formData,
  refreshPage,
  goBack,
  onCallBack,
  groupsFields,
}: ActionsFormProps) => {
  const canContinue = useMemo(() => {
    const validate = validateFields(groupsFields, formData);
    console.log("[canContinue]", validate);
    return !!validate;
  }, [formData, groupsFields]);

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
            disabled={canContinue}
            onClick={() => {
              onCallBack();
            }}
          >
            Persquisar
          </ButtonAtom>
        </Grid>
      </GridAtom>
    </GridAtom>
  );
};
