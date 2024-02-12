import { GridAtom, InputTextAtom, LabelAtom } from "../../../../atoms";

export const MbWayFields = () => {
  return (
    <GridAtom direction="row" gap={4} style={{ maxWidth: 416 }}>
      <GridAtom md={12}>
        <LabelAtom htmlFor="ip_mbWay_phone_number" important={true}>
          Número de Telefone
        </LabelAtom>
        <InputTextAtom
          id="ip_mbWay_phone_number"
          type="number"
          placeholder="e.g. 000 000 000"
          defaultValue={``}
          onChangeCallback={(e) => {
            console.log("Nome do Titular", e);
          }}
        />
      </GridAtom>
    </GridAtom>
  );
};
