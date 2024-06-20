import { GridAtom, SpaceAtom } from "@/components/atoms";
import { Box } from "@mui/material";
import { useState } from "react";
import { GroupConstructor, FormActions } from "./components";
import useGroupVisibility from "./hook/useGroupVisibility";
import useAddGroupFields from "./hook/useAddGroupFieldsProps";
import testGateway from './data/gatewayData.json'
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";

export type FieldsTypes =
  | "text"
  | "select"
  | "radio"
  | "check"
  | "textarea"
  | "number"
  | "date"
  | "email"
  | "phone"
  | "password";

type FieldsColumn = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

type OptionsTypes = {
  value: string;
  option: string;
};

export interface FieldsStructure {
  id: number;
  label: string;
  name: string;
  type: FieldsTypes | string;
  columnSize: FieldsColumn | number;
  options: OptionsTypes[] | null;
  important: boolean;
  default: string | number;
  textError: string;
  placeholder: string;
  minlength: number;
  maxlength: number;
}

export interface GroupFields {
  id: number;
  groupName: string;
  title?: string;
  subTitle?: string;
  key?: string;
  fields: FieldsStructure[];
}

export interface FormModuleProps {
  onCallBack: () => void;
  setFormData: any;
  groupsFields: GroupFields[];
}

export const FormModule = ({ groupsFields, onCallBack }: FormModuleProps) => {
  const [_packData] = useAtom(packDataStore);
  const [preData, setPreData] = useState<any | null>(null);
  
  const keys = ["entering_tax_information"];
  const quantity = 2;
  const fieldsTemplate = testGateway
  const extendedGroupsFields = useAddGroupFields({ groupsFields, quantity, fieldsTemplate });
  const visibleGroups = useGroupVisibility({ groupsFields: extendedGroupsFields, keys, preData});

  const handleFormActions = () => {
    console.log("[handleFormActions]");
    onCallBack();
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
          console.log("[PREV DATA]", preData);
        }
      }}
    >
      <GridAtom gap={8}>
        <GroupConstructor
          groupsFields={visibleGroups ?? extendedGroupsFields}
          setPreData={setPreData}
        />
        <FormActions
          onCallBack={handleFormActions}
          error={false}
          refreshPage={() => {
            console.log("[refreshPage]");
          }}
          formData={preData}
        />
        <SpaceAtom v={75} />
      </GridAtom>
    </Box>
  );
};
