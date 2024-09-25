import { GridAtom, InputTextAtom, LabelAtom } from "../../../../atoms";

export const MbWayFields = () => {
  return (
    <GridAtom direction="row" gap={4} style={{ maxWidth: 416 }}>
      <GridAtom md={12}>
        <LabelAtom htmlFor="ip_mbWay_phone_number" important={true}>
          Número de Telefone
        </LabelAtom>
        <InputTextAtom
          type="number"
          field={{
            id: "ip_mbWay_phone_number",
            placeholder: "e.g. 000 000 000",
            maxlength:15
          }}
          defaultValue={``}
          onChangeCallback={() => {}}
        />
      </GridAtom>
    </GridAtom>
  );
};
