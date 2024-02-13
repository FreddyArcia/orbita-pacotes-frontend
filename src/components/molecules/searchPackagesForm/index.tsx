import { Alert, Box } from "@mui/material";
import { ButtonAtom, GridAtom } from "../../atoms";
import { useState } from "react";
import PackagesInfoModule from "./packagesInfo";
import "./style.css";
import AllocationInfoModule from "./allocationInfo";
import { defaultDataForm, mandatoryFields } from "./defaultData";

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
      console.log(handlePesquisarClick, fieldsData)
      return;
    }

    console.log(handlePesquisarClick, fieldsData)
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
            fieldsData={fieldsData}
            cleanValue={cleanValue}
            onChangeCallback={(data: Array<any>) =>
              setFieldsData({ ...fieldsData, distribution: data })
            }
          />
        </GridAtom>
      </GridAtom>

      <GridAtom>
        <GridAtom direction="row" justifyContent="flex-end">
          <GridAtom p={1}>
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
          </GridAtom>
          <GridAtom p={1}>
            <ButtonAtom
              onClick={() => {
                refreshPage();
              }}
              variant="outlined"
            >
              Limpar Formulário
            </ButtonAtom>
          </GridAtom>
          <GridAtom p={1}>
            <ButtonAtom
              onClick={() => {
                handlePesquisarClick();
              }}
            >
              Persquisar
            </ButtonAtom>
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </Box>
  );
};
export default SearchPackagesFormModules;
