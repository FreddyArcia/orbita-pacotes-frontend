import { GridAtom, InputCheckBoxAtom } from "@/components/atoms";
import useAddGroupFields from "../form/hook/useAddGroupFields";
import gatewayFieldsData from "./data/gatewayFieldsData.json";
import { groupingFormData } from "../form/lib/transformData";
import fieldData from "./data/fieldsData.json";
import { PreDataType } from "../form/type";
import { ExtraInfo } from "../extraInfo";
import { navigateTo } from "@/utils";
import { FormModule } from "../form";
import { useState } from "react";
import "./style.css";

import preBookingTestData from "@/api/testData/preBookingTestData.json";

export const CheckOutSimpleMolecule = () => {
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
    navigateTo("check_out/sales_receipt");
  };

  return (
    <GridAtom gap={6}>
      <FormModule
        actionBtnLabel="Finalizar Reserva"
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
              console.log("[CheckOutSimpleMolecule] [value]", value.i_reed);
              setI_reed(Boolean(value.i_reed));
            }}
          />
        }
        groupsFields={extendedGroupsFields}
        keysList={keys}
        info={<ExtraInfo data={preBookingTestData} />}
        onCallBack={handleSendData}
      />
    </GridAtom>
  );
};
