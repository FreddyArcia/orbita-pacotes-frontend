import { GridAtom, InputTextAtom, LabelAtom } from "../../../../atoms";

export const CreditCardFields = () => {
  return (
    <GridAtom direction="row" gap={4} style={{ maxWidth: 416 }}>
      <GridAtom md={12}>
        <LabelAtom htmlFor="ip_nome" important={true}>
          Nome do Titular
        </LabelAtom>
        <InputTextAtom
          id="ip_nome"
          type="text"
          placeholder="e.g. João Santos"
          defaultValue={``}
          onChangeCallback={(e) => {
            console.log("Nome do Titular", e);
          }}
        />
      </GridAtom>

      <GridAtom md={12}>
        <LabelAtom htmlFor="ip_lastNome" important={true}>
          Número do Cartão
        </LabelAtom>
        <InputTextAtom
          id="ip_lastNome"
          type="number"
          placeholder="e.g. 0000 1111 2222 3333"
          defaultValue={""}
          onChangeCallback={(e) => {
            console.log(e);
          }}
        />
      </GridAtom>

      <GridAtom md={5.5}>
        <LabelAtom htmlFor="ip_birthdate">Data de validade</LabelAtom>
        <InputTextAtom
          id="ip_birthdate"
          type="date"
          placeholder="DD/MM/AAAA"
          defaultValue={""}
          onChangeCallback={(e) => {
            console.log(e);
          }}
        />
      </GridAtom>

      <GridAtom md={5.5}>
        <LabelAtom htmlFor="ip_email">CVC</LabelAtom>
        <InputTextAtom
          id="ip_email"
          type="number"
          placeholder="e.g. 000"
          defaultValue={""}
          onChangeCallback={(e) => {
            console.log(e);
          }}
        />
      </GridAtom>
    </GridAtom>
  );
};
