import { ButtonAtom, GridAtom } from "@/components/atoms";
import { Alert, Grid } from "@mui/material";
import { FormDataToSeach } from "@/api/packages/filterAndSearch/type";
import { mandatoryFields } from "../lib";

interface ActionsFormProps {
  error: boolean | null;
  refreshPage: () => void;
  onCallBack: () => void;
  formData: FormDataToSeach | null;
  disabled: boolean;
}

export const FormActions = ({
  error,
  formData,
  refreshPage,
  onCallBack,
  disabled,
}: ActionsFormProps) => {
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
        <Grid p={1}>
          <ButtonAtom
            disabled={disabled ? disabled : !mandatoryFields(formData!)}
            onClick={() => {
              onCallBack();
            }}
          >
            Pesquisar
          </ButtonAtom>
        </Grid>
      </GridAtom>
    </GridAtom>
  );
};
