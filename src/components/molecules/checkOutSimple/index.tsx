import { ButtonAtom, GridAtom, InputCheckBoxAtom } from "@/components/atoms";
import { ExtraInfo } from "../extraInfo";
import { FormModule } from "../form";
import { useState } from "react";
import "./style.css";

import { useAtom } from "jotai";
import { preBookingDataStore } from "@/store/packages/preBooking";
import { navigateTo } from "@/utils";
import { useCheckOutSimple } from "./hooks/useCheckOutSimple";

export const CheckOutSimpleMolecule = () => {
  const [preBookingData] = useAtom(preBookingDataStore);
  const [testFormMode, setTestFormMode] = useState(false);

  const { extendedGroupsFields, handleSendData, loading, error } =
    useCheckOutSimple(testFormMode);

  const keys = ["tax_information"];

  const [i_reed, setI_reed] = useState<boolean>(false);

  return (
    <GridAtom gap={6}>
      <ButtonAtom
        onClick={() => setTestFormMode(!testFormMode)}
        variant={testFormMode ? "contained" : "outlined"}
      >
        {testFormMode ? "Delete" : "Add"} Test Data
      </ButtonAtom>
      <FormModule
        error={error}
        actionBtnLabel="Finalizar Reserva"
        externalApproval={i_reed}
        additionalFields={
          <InputCheckBoxAtom
            id={"1000_i_reed_1"}
            name={"i_reed"}
            options={[
              {
                option: "Li e concordo com as condições de cancelamento",
                value: "i_reed",
              },
            ]}
            onChangeCallback={(value) => {
              setI_reed(Boolean(value.i_reed));
            }}
          />
        }
        groupsFields={extendedGroupsFields}
        keysList={keys}
        info={<ExtraInfo data={preBookingData.prebooking_standard_data} />}
        onCallBack={handleSendData}
        onGoBackCallBack={() => navigateTo("/package-details")}
        loading={loading}
      />
    </GridAtom>
  );
};
