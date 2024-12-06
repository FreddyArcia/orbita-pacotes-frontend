import { Box, CircularProgress } from "@mui/material";
import { useEffect, useState } from "react";
import PackagesInfoModule from "./packagesInfo";
import { get_destinations } from "@/api/packages/filterAndSearch";
import {
  Continent,
  FormDataToSeach,
} from "@/api/packages/filterAndSearch/type";
import { FormActions } from "./formActions";
import "./style.css";
import { ApiResponsePackages as ApiResp } from "@/api/packages/type";
import { GridAtom, SpaceAtom, TitleAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";
import { useSearchPackage } from "@/hooks/apiQueri/useSearchPackage";
import { useAtom } from "jotai";
import { packDataHistoryStore } from "@/store/packages/packDataHistoryAtom";

export const SearchPackagesFormModules = () => {
  const [, setPackDataHistory] = useAtom(packDataHistoryStore);
  const { setCourier } = useCourier();
  const [formData, setFormData] = useState<FormDataToSeach | null>(null);
  const [updatingData, setUpdatingData] = useState(false);
  const [destinyPackData, setDestinyPackData] =
    useState<Array<Continent> | null>(null);
  const [errorField] = useState<boolean | null>(false);

  const { handleSearchPackage } = useSearchPackage();
  const refreshPage = () => window.location.reload();

  useEffect(() => {
    if (!destinyPackData) {
      setPackDataHistory(null);
      get_destinations()
        .then((response: ApiResp) => {
          const { data, status_code } = response;
          const newData = data as Array<Continent>;
          if (!newData ?? newData?.length === 0 ?? status_code !== 200) {
            setCourier({
              severity: "error",
              type: "snackbar",
              isOpen: true,
              duration: 9000,
              title: "Nenhum dado",
              message:
                "Não existem dados disponíveis neste momento, tente novamente mais tarde!",
            });
            setDestinyPackData([]);
          } else {
            setDestinyPackData(newData);
          }
        })
        .catch((error) => console.error("[get_destinations]", error));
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
            setUpdatingData={setUpdatingData}
          />
          <FormActions
            disabled={updatingData}
            formData={formData}
            error={errorField}
            refreshPage={refreshPage}
            onCallBack={() => handleSearchPackage({ data: formData! })}
          />
          <SpaceAtom v={75} />
        </GridAtom>
      )}
    </Box>
  );
};
export default SearchPackagesFormModules;
