import { GridAtom, InputCheckBoxAtom } from "@/components/atoms";
import { FormModule } from "../form";
import fieldData from "./data/fieldsData.json";
import gatewayFieldsData from "./data/gatewayFieldsData.json";
// import { useEffect, useState } from "react";
import "./style.css";
import useAddGroupFields from "../form/hook/useAddGroupFields";
import { PreDataType } from "../form/type";
import { FormInfo } from "./components/formInfo";
import { groupingFormData } from "../form/lib/transformData";
import { useState } from "react";

export const CheckOutSimpleMolecule = () => {
  // const [formData, setFormData] = useState<PreDataType>(null);
  const quantity = 2;
  const keys = ["tax_information"];

  const [i_reed, setI_reed] = useState<boolean>(false);

  const extendedGroupsFields = useAddGroupFields({
    groupsFields: fieldData,
    quantity,
    newData: gatewayFieldsData,
  });
  const handleSendData = (data: PreDataType) => {
    const groupingData = groupingFormData(data);
    console.log("[CheckOutSimpleMolecule]", groupingData);
  };

  return (
    <GridAtom gap={6}>
      <FormModule
        externalApproval={i_reed}
        additionalFields={
          <InputCheckBoxAtom
            id={"1000"}
            name={"i_reed"}
            options={[
              {
                option: "Li e concordo com as condições de cancelamento",
                value: "i_reed",
              },
            ]}
            onChangeCallback={(value) => {
              console.log(value.i_reed);
              setI_reed(Boolean(value.i_reed));
            }}
          />
        }
        groupsFields={extendedGroupsFields}
        keysList={keys}
        info={<FormInfo />}
        onCallBack={handleSendData}
      />
    </GridAtom>
  );
};
