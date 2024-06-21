import { GridAtom } from "@/components/atoms";
import { FormModule } from "../form";
import fieldData from "./data/fieldsData.json";
import gatewayFieldsData from "./data/gatewayFieldsData.json";
import { useEffect, useState } from "react";
import './style.css'
import useAddGroupFields from "../form/hook/useAddGroupFields";
import { PreDataType } from "../form/type";
import { FormInfo } from "./components/formInfo";

export const CheckOutSimpleMolecule = () => {
  const [formData, setFormData] = useState<PreDataType>(null);
  const quantity = 2;
  const keys = ["entering_tax_information"];

  const extendedGroupsFields = useAddGroupFields({
    groupsFields: fieldData,
    quantity,
    newData: gatewayFieldsData,
  });

  useEffect(() => {
    if (formData) {
      console.log("[CheckOutSimpleMolecule formData]", formData);
    }
  }, [formData]);


  return (
    <GridAtom gap={6}>
      <FormModule
        groupsFields={extendedGroupsFields}
        keysList={keys}
        info={<FormInfo />}
        onCallBack={(data) => {
          setFormData(data)
        }}
      />
    </GridAtom>
  );
};
