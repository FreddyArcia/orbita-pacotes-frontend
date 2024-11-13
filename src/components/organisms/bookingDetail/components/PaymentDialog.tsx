import {
  ButtonAtom,
  GridAtom,
  InputTextAtom,
  RowAtom,
  TextAtom,
  TitleAtom,
} from "@/components/atoms";
import InputRadioAtom from "@/components/atoms/inputRadio";
import { useCourier } from "@/lib/CourierContext";
import { CircularProgress } from "@mui/material";
import { useState } from "react";

export const PaymentDialog = ({
  onCallBack,
  booking_uuid,
  variant,
}: {
  onCallBack: (action: string, booking_uuid: string) => void;
  booking_uuid: string;
  variant: "customer" | "operator";
}) => {
  const { setCourier } = useCourier();
  const [currentState, setCurrentState] = useState("1");

  const [loading] = useState();
  return (
    <GridAtom gap={4} style={{ width: "100%" }}>
      <GridAtom gap={1}>
        <TitleAtom type="h2">Pagamento de cliente</TitleAtom>
        <TextAtom color="#78858C">
          Atualizado pela última vez a: 01/01/2025
        </TextAtom>
      </GridAtom>
      {variant === "operator" && (
        <GridAtom gap={1}>
          <TitleAtom type="h3" style={{ margin: 0 }}>
            Data limite
          </TitleAtom>
          <InputTextAtom
            style={{ flex: 1, maxWidth: 158, pointerEvents: 'none' }}
            type="date"
            field={{ id: "data", name: "data" }}
            defaultValue={"2025-10-03"}
            onChangeCallback={(value) => {
              console.info(value);
            }}
          />
        </GridAtom>
      )}
      <GridAtom gap={1}>
        <TitleAtom type="h3" style={{ margin: 0 }}>
          Estado
        </TitleAtom>
        <InputRadioAtom
          orientation="row"
          name="state"
          id="state"
          onChangeCallback={(value) => {
            setCurrentState(value);
          }}
          defaultValue={currentState}
          options={[
            { option: "Não pago", value: "1" },
            { option: "Pagamento parcial", value: "2" },
            { option: "Pagamento completo", value: "3" },
          ]}
        />
      </GridAtom>

      <GridAtom gap={1}>
        <TitleAtom type="h3" style={{ margin: 0, fontWeight: 400 }}>
          <strong>Valor total:</strong> 1400 €
        </TitleAtom>
        {currentState === "2" && (
          <RowAtom alignItems="center" gap={1}>
            <TitleAtom
              type="h3"
              style={{
                width: 85,
                flex: "none",
                margin: 0,
                fontWeight: 400,
              }}
            >
              <strong>Valor pago:</strong>
            </TitleAtom>
            <InputTextAtom
              style={{ flex: 1, maxWidth: 90 }}
              type="number"
              field={{ id: "value", name: "value", placeholder: "0" }}
              onChangeCallback={(value) => {
                console.info(value);
              }}
            />
            <TitleAtom
              type="h3"
              style={{
                width: 10,
                flex: "none",
                margin: 0,
                fontWeight: 400,
              }}
            >
              €
            </TitleAtom>
          </RowAtom>
        )}
        {currentState === "2" && (
          <TitleAtom type="h3" style={{ margin: 0, fontWeight: 400 }}>
            <strong>Dívida do cliente:</strong> 1400 €
          </TitleAtom>
        )}
      </GridAtom>

      <RowAtom justifyContent="flex-end" gap={2}>
        <ButtonAtom
          variant="outlined"
          size="small"
          style={{ flex: "initial", minWidth: 100 }}
          onClick={() =>
            setCourier({
              isOpen: false,
              type: "dialog",
            })
          }
        >
          Cancelar
        </ButtonAtom>
        <ButtonAtom
          style={{ flex: "initial", minWidth: 100 }}
          size="small"
          onClick={() => onCallBack("onClick", booking_uuid)}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} /> : "Guardar"}
        </ButtonAtom>
      </RowAtom>
    </GridAtom>
  );
};
