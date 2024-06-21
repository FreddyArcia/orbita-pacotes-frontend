import { GridAtom, SpaceAtom } from "@/components/atoms";
import { Box } from "@mui/material";
import { useState } from "react";
import { GroupConstructor, FormActions } from "./components";
import useGroupVisibility from "./hook/useGroupVisibility";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { validateFields } from "./lib/validateFields";
import { navigateTo } from "@/utils";
import { ErrorFrormType, FormModuleProps, PreDataType } from "./type";

export const FormModule = ({ groupsFields, onCallBack, keysList, info }: FormModuleProps) => {
  const [_packData] = useAtom(packDataStore);
  const [preData, setPreData] = useState<PreDataType | null>(null);
  const [errorForm, setErrorData] = useState<ErrorFrormType>(null)

  const visibleGroups = useGroupVisibility({
    groupsFields,
    keys: keysList ?? [],
    preData,
  });

  const handleFormActions = () => {
    onCallBack(preData);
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
          const isFormDataValid = validateFields(visibleGroups, preData)
          setErrorData(isFormDataValid)
          console.log("[PREV DATA]", preData, isFormDataValid);
        }
      }}
    >
      <GridAtom gap={8}>
        <GroupConstructor
          errorForm={errorForm}
          groupsFields={visibleGroups}
          setPreData={setPreData}
        />
        {info}
        <FormActions
          onCallBack={handleFormActions}
          goBack={()=>{navigateTo("/custom-package");}}
          error={false}
          groupsFields={visibleGroups}
          formData={preData}
        />
        <SpaceAtom v={75} />
      </GridAtom>
    </Box>
  );
};
