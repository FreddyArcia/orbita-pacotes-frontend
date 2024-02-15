import { Alert, Box, Grid } from "@mui/material";
import { ButtonAtom, GridAtom } from "../../atoms";
import { useState } from "react";
import PackagesInfoModule from "./packagesInfo";
import "./style.css";
import AllocationInfoModule from "./allocationInfo";
import { defaultDataForm, mandatoryFields } from "./defaultData";
import { navigateTo } from "../../../utils";

export interface FieldsDataIt {
  destination: string;
  starting_date: string;
  exit_point: string;
  number_of_nights: string;
  distribution: Array<any>;
}

export const SearchPackagesFormModules = () => {
  const [cleanValue, setCleanValue] = useState(false);
  const [errorField, setErrorField] = useState(false);
  const [fieldsData, setFieldsData] = useState<FieldsDataIt>(defaultDataForm);

  const refreshPage = () => {
    setCleanValue(true);
    setFieldsData(defaultDataForm);

    setInterval(() => {
      setCleanValue(false);
    }, 1000);
  };
  const handlePesquisarClick = () => {
    if (!mandatoryFields(fieldsData)) {
      setErrorField(true);
      console.log(
        "handlePesquisarClick",
        fieldsData,
        "ErrorField:",
        errorField
      );
      return;
    }

    console.log("handlePesquisarClick", fieldsData);
    navigateTo('result');
    setErrorField(false);
  };

  return (
    <Box
      component="form"
      id="main_searchPackages_form"
      sx={{
        "& .MuiTextField-root": { m: 0, width: "100%" },
      }}
      noValidate={false}
      autoComplete="on"
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handlePesquisarClick();
        }
      }}
    >
      <GridAtom gap={4}>
        <GridAtom>
          <PackagesInfoModule
            cleanValue={cleanValue}
            error={errorField}
            setFieldsData={setFieldsData}
            fieldsData={fieldsData}
          />
        </GridAtom>
        <GridAtom>
          <AllocationInfoModule
            disabled={!fieldsData.destination}
            fieldsData={fieldsData}
            cleanValue={cleanValue}
            onChangeCallback={(data: Array<any>) =>
              setFieldsData({ ...fieldsData, distribution: data })
            }
          />
        </GridAtom>

        <GridAtom>
          <GridAtom direction="row" justifyContent="flex-end">
            <Grid item p={1}>
              {errorField && (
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
                disabled={!mandatoryFields(fieldsData)}
                onClick={() => {
                  handlePesquisarClick();
                }}
              >
                Persquisar
              </ButtonAtom>
            </Grid>
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </Box>
  );
};
export default SearchPackagesFormModules;
