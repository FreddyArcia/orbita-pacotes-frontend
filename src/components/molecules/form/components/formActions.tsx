import { ButtonAtom, GridAtom } from "@/components/atoms";
import { Alert, Grid } from "@mui/material";
import { mandatoryFields } from "../lib/mandatoryFields";

interface ActionsFormProps {
  error: boolean | null;
  refreshPage: () => void;
  onCallBack: () => void;
  formData: any | null;
}

export const FormActions = ({
  error,
  formData,
  refreshPage,
  onCallBack,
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
            disabled={!mandatoryFields(formData!)}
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
