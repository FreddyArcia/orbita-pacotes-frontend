import { Box, CircularProgress } from "@mui/material";
import { GridAtom } from "../../atoms";
import { useEffect, useState } from "react";
import PackagesInfoModule from "./packagesInfo";
import { display_details } from "@/api/packages/filterAndSearch";
import { BaseResponseOP, Continent } from "@/api/packages/filterAndSearch/type";
import { FormActions } from "./formActions";
import "./style.css";
import { FormDataToSeach } from "./packagesInfo/type";
import { navigateTo } from "@/utils";

export const SearchPackagesFormModules = () => {
  const [formData, setFormData] = useState<FormDataToSeach | null>(null);
  const [destinyPackData, setDestinyPackData] =
    useState<Array<Continent> | null>(null);
  const [errorField] = useState<boolean | null>(false);

  const refreshPage = () => window.location.reload();

  const handleSearchPackage = () => {
    console.log("[PRE DATA FORM]", formData);
    navigateTo("custom-package");
  };

  useEffect(() => {
    if (!destinyPackData) {
      display_details()
        .then((response: BaseResponseOP) => {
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
            formData={formData}
            error={errorField!}
            setFieldsData={setFormData}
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
