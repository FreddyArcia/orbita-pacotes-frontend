import { Alert, Box, Grid } from "@mui/material";
import { ButtonAtom, GridAtom } from "../../atoms";
import { useState } from "react";
import PackagesInfoModule from "./packagesInfo";
import "./style.css";
import AllocationInfoModule from "./allocationInfo";
import { mandatoryFields } from "./defaultData";
import { navigateTo } from "../../../utils";
import { useAtom } from "jotai";
import { formDataStore } from "@/store/packages/formDataAtom";

export const SearchPackagesFormModules = () => {
  const [formData, setFormData] = useAtom(formDataStore)
  const [cleanValue, setCleanValue] = useState(false);
  const [errorField, setErrorField] = useState(false);

  const refreshPage = () => {
    setCleanValue(true);
    setInterval(() => {
      setCleanValue(false);
    }, 1000);
  };

  // useEffect(()=>{
  //   if(cleanValue) {
  //     setFormData(defaultDataForm);
  //   } 
  // },[cleanValue])

  const handlePesquisarClick = () => {
    if (!mandatoryFields(formData!)) {
      setErrorField(true);
      return;
    }
    navigateTo('custom-package');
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
            setFieldsData={setFormData}
            fieldsData={formData!}
          />
        </GridAtom>
        <GridAtom>
          <AllocationInfoModule
            disabled={!formData?.destination}
            fieldsData={formData!}
            cleanValue={cleanValue}
            onChangeCallback={(data: Array<any>) =>
              setFormData({ ...formData!, distribution: data })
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
                disabled={!mandatoryFields(formData!)}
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
