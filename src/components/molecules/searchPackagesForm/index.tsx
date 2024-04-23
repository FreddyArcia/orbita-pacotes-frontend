import { Box, CircularProgress } from "@mui/material";
import { GridAtom } from "../../atoms";
import { useEffect, useState } from "react";
import PackagesInfoModule from "./packagesInfo";
import "./style.css";
import { mandatoryFields } from "./defaultData";
import { navigateTo } from "../../../utils";
import { FormDataAtom } from "@/store/packages/formDataAtom";
import { display_details } from "@/api/packages/filterAndSearch";
import {
  BaseResponseOP,
  Continent,

} from "@/api/packages/filterAndSearch/type";
import { FormActions } from "./formActions";

export const SearchPackagesFormModules = () => {
  const [formData, setFormData] = useState<FormDataAtom | null>(null);
  const [destinyPackData, setDestinyPackData] =
    useState<Array<Continent> | null>(null);
  const [errorField, setErrorField] = useState<boolean | null>(false);

  const refreshPage = () => {
    if (formData) {
      setFormData(null);
    }
  };

  const handleSearchPackage = () => {
    if (!mandatoryFields(formData!)) {
      setErrorField(null);
      return;
    }
    navigateTo("custom-package");
    setErrorField(null);
  };

  useEffect(() => {
    if (!destinyPackData) {
      display_details()
        .then((response: BaseResponseOP) => {
          console.log("[display_details]", response);
          setDestinyPackData(response.data as Array<Continent>);
        })
        .catch((error) => console.log("[display_details]", error));
    }
  }, []);

  if (!destinyPackData) {
    return (
      <GridAtom>
        <CircularProgress />
      </GridAtom>
    );
  }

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
          handleSearchPackage();
        }
      }}
    >
      <GridAtom gap={4}>
        <GridAtom>
          <PackagesInfoModule
            error={errorField!}
            setFieldsData={setFormData}
            fieldsData={formData!}
            destinyPackData={destinyPackData}
          />
        </GridAtom>
        <FormActions
          formData={formData}
          error={errorField}
          refreshPage={refreshPage}
          callBack={handleSearchPackage}
        />
      </GridAtom>
    </Box>
  );
};
export default SearchPackagesFormModules;
