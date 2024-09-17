import { Box, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import PackagesInfoModule from "./packagesInfo";
import {
  availability_flow,
  get_destinations,
} from "@/api/packages/filterAndSearch";
import {
  AvailabilityFlowResponse,
  Continent,
  FormDataToSeach,
} from "@/api/packages/filterAndSearch/type";
import { FormActions } from "./formActions";
import "./style.css";
import { navigateTo } from "@/utils";
// import { searchFormDataStore } from "@/store/packages/searchFormDataAtom";
// import { useAtom } from "jotai";
import { ApiResponsePackages as ApiResp } from "@/api/packages/type";
import { GridAtom, SpaceAtom, TitleAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";

export const SearchPackagesFormModules = () => {
  const { setCourier } = useCourier();
  // const [, setSearchFormData] = useAtom(searchFormDataStore);
  const [formData, setFormData] = useState<FormDataToSeach | null>(null);
  const [destinyPackData, setDestinyPackData] =
    useState<Array<Continent> | null>(null);
  const [errorField] = useState<boolean | null>(false);

  const refreshPage = () => window.location.reload();

  const handleSearchPackage = () => {
    // setSearchFormData(formData);
    // localStorage.setItem("searchFormData", JSON.stringify(formData!));
    if (formData) {
      setCourier({
        type: "loading",
        isOpen: true,
      });
      availability_flow({data: formData})
        .then((response) => {
          console.log('availability_flow', response)
          if (response) {
            const data = response.data as AvailabilityFlowResponse;
            navigateTo(`custom-package/${data.request_uuid}`);
          }
        })
        .finally(() => {
          setCourier({
            type: "loading",
            isOpen: false,
          });
        });
    }
  };

  useEffect(() => {
    if (!destinyPackData) {
      get_destinations()
        .then((response: ApiResp) => {
          const { data, status_code } = response;
          const newData = data as Array<Continent>;
          if (
            !newData ??
            newData?.length === 0 ??
            status_code === 422 ??
            status_code === 400
          ) {
            setCourier({
              severity: "error",
              type: "snackbar",
              isOpen: true,
              duration: 9000,
              title: "Nenhum dado",
              message:
                "Não existem dados disponíveis neste momento, tente novamente mais tarde!",
            });
            // console.error("\n[error] [get_destinations]", response);
            setDestinyPackData([]);
          } else {
            // console.log("\n[response] [get_destinations]", newData);
            setDestinyPackData(newData);
          }
        })
        .catch((error) => console.log("[get_destinations]", error));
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
          console.log("[PREV] [formData]", formData);
        }
      }}
    >
      {destinyPackData.length === 0 ? (
        <GridAtom gap={8}>
          <TitleAtom type="h2">Sem dados!</TitleAtom>
          Por favor, tente novamente reiniciando a página.
        </GridAtom>
      ) : (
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
            onCallBack={handleSearchPackage}
          />
          <SpaceAtom v={75} />
        </GridAtom>
      )}
    </Box>
  );
};
export default SearchPackagesFormModules;
