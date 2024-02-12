import { useEffect, useState } from "react";
import { GridAtom, TitleAtom, LabelAtom } from "../../../atoms";
import InputRadioAtom, { InputRadioAtomType } from "../../../atoms/inputRadio";

const BookingInfoMolecule = ({
  cleanValue,
  defaultValue,
  onChangeCallback,
}: InputRadioAtomType) => {
  const [newDefault, setNewDefault] = useState(defaultValue);

  useEffect(() => {
    setNewDefault(defaultValue);
  }, [defaultValue]);

  const reservation_type_options = [
    { option: "Económico", value: "economic" },
    { option: "Premium", value: "premium" },
  ];

  const handleCallback = (data: string) => {
    onChangeCallback(data);
  };
  return (
    <GridAtom gap={3}>
      <GridAtom xs={12}>
        <TitleAtom type="h2">Informações de Reserva</TitleAtom>
      </GridAtom>
      <GridAtom direction="row">
        <GridAtom lg={12}>
          <LabelAtom important={true}>Tipo de Reserva</LabelAtom>
          <InputRadioAtom
            cleanValue={cleanValue}
            options={reservation_type_options}
            name="reservation_type"
            defaultValue={newDefault ?? 0} //0 is the first element
            onChangeCallback={(data) => {
              handleCallback(data);
            }}
          />
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default BookingInfoMolecule;
