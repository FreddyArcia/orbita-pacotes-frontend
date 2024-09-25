import { GridAtom, InputTextAtom, LabelAtom } from "../../../../atoms";

export const CreditCardFields = () => {
  return (
    <GridAtom direction="row" gap={4} style={{ maxWidth: 416 }}>
      <GridAtom md={12}>
        <LabelAtom htmlFor="ip_nome" important={true}>
          Nome do Titular
        </LabelAtom>
        <InputTextAtom
          type="text"
          field={{
            id: "ip_nome",
            placeholder: "e.g. João Santos",
          }}
          defaultValue={``}
          onChangeCallback={() => {}}
        />
      </GridAtom>

      <GridAtom md={12}>
        <LabelAtom htmlFor="ip_card" important={true}>
          Número do Cartão
        </LabelAtom>
        <InputTextAtom
          type="number"
          field={{
            id: "ip_card",
            placeholder: "e.g. 0000 1111 2222 3333",
            maxlength: 20
          }}
          defaultValue={""}
          onChangeCallback={() => {}}
        />
      </GridAtom>

      <GridAtom md={5.5}>
        <LabelAtom htmlFor="ip_birthdate">Data de validade</LabelAtom>
        <InputTextAtom
          type="date"
          field={{
            id: "ip_birthdate",
            placeholder: "DD/MM/AAAA",
          }}
          defaultValue={""}
          onChangeCallback={() => {}}
        />
      </GridAtom>

      <GridAtom md={5.5}>
        <LabelAtom htmlFor="ip_cvc">CVC</LabelAtom>
        <InputTextAtom
          type="number"
          field={{
            id: "ip_cvc",
            placeholder: "e.g. 000",
            maxlength:3
          }}
          defaultValue={""}
          onChangeCallback={() => {}}
        />
      </GridAtom>
    </GridAtom>
  );
};
