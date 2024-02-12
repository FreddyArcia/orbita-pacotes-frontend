import { useContext, useEffect, useState } from "react";
import {
  GridAtom,
  TitleAtom,
  DividingLineAtom,
  PaymentMethodsTagsAtom,
} from "../../../atoms";
import { CreditCardFields, MbWayFields } from "./renderFields";
import { CheckoutMainContext } from "../../../organisms/checkOut";

const PaymentInfoMolecule = () => {
  const [radioSelected, setRadioSelected] = useState("pagar_depois");
  const propsContext = useContext(CheckoutMainContext);

  const handleChangeValue = (newPaymentType: string) => {
    propsContext?.upDateFormData({
      ...propsContext?.formData,
      payment_type: newPaymentType,
    });
  };
  
  useEffect(() => {
    if (radioSelected && radioSelected.length > 0) {
      handleChangeValue(radioSelected);
    }
  }, [radioSelected]);

  return (
    <GridAtom gap={3}>
      <GridAtom>
        <TitleAtom type="h1">Informações de Pagamento</TitleAtom>
      </GridAtom>
      <GridAtom direction="row" xs={12}>
        <GridAtom direction="row" gap={4}>
          <PaymentMethodsTagsAtom
            setSadioSelected={setRadioSelected}
            radioSelected={radioSelected}
          />
          <DividingLineAtom orientation="h" />
          {radioSelected == "creditCard" && <CreditCardFields />}
          {radioSelected == "mbWay" && <MbWayFields />}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default PaymentInfoMolecule;
