import { Box, CircularProgress } from "@mui/material";
import { GridAtom, SpaceAtom } from "../../atoms";
import { useEffect, useState } from "react";
import PackagesInfoModule from "./packagesInfo";
import { display_details } from "@/api/packages/filterAndSearch";
import { Continent } from "@/api/packages/filterAndSearch/type";
import { FormActions } from "./formActions";
import "./style.css";
import { FormDataToSeach } from "./packagesInfo/type";
import { navigateTo } from "@/utils";
import { searchFormDataStore } from "@/store/packages/searchFormDataAtom";
import { useAtom } from "jotai";
import { BaseResponsePackages } from "@/api/packages/type";

export const SearchPackagesFormModules = () => {
  const [, setSearchFormData] = useAtom(searchFormDataStore);
  const [formData, setFormData] = useState<FormDataToSeach | null>(null);
  const [destinyPackData, setDestinyPackData] =
    useState<Array<Continent> | null>(null);
  const [errorField] = useState<boolean | null>(false);

  const refreshPage = () => window.location.reload();

  const handleSearchPackage = () => {
    setSearchFormData(formData);
    localStorage.setItem("searchFormData", JSON.stringify(formData!));

    navigateTo("custom-package");
  };

  useEffect(() => {
    if (!destinyPackData) {
      display_details()
        .then((response: BaseResponsePackages) => {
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
          console.log('[PREV formData]',formData)
        }
      }}
    >
      <GridAtom gap={8}>
        <PackagesInfoModule
          formData={formData}
          error={errorField!}
          setFieldsData={setFormData}
          destinyPackData={destinyPackData}
        />
        <FormActions
          formData={formData}
          error={errorField}
          refreshPage={refreshPage}
          callBack={handleSearchPackage}
        />
        <SpaceAtom v={75}/>
      </GridAtom>
    </Box>
  );
};
export default SearchPackagesFormModules;
