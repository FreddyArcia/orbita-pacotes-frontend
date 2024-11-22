import {
  ButtonAtom,
  GridAtom,
  RowAtom,
  SelectAtom,
  TextAtom,
  TitleAtom,
} from "@/components/atoms";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import { Switch } from "@mui/material";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { useCourier } from "@/lib/CourierContext";
import { useState } from "react";

const selectOptions = [
  { option: "90 dia antes", value: "90" },
  { option: "70 dia antes", value: "70" },
  { option: "60 dia antes", value: "60" },
  { option: "30 dia antes", value: "30" },
  { option: "15 dia antes", value: "15" },
  { option: "7 dia antes", value: "7" },
  { option: "1 dia antes", value: "1" },
];

export const MessSettingsDialog = ({
  onCallBack,
}: {
  onCallBack: () => void;
}) => {
  const { setCourier } = useCourier();
  const [nSelects, setNSelects] = useState(0);

  return (
    <DialogTemplate
      title="Ativar lembretes"
      nodeDescription={
        <GridAtom gap={4}>
          <TextAtom>Defina os lembretes de pacotes que irá receber.</TextAtom>
          <GridAtom gap={1}>
            <RowAtom justifyContent="space-between" alignItems="center">
              <TitleAtom type="h3" style={{ margin: 0 }}>
                Custos de cancelamento
              </TitleAtom>
              <Switch inputProps={{ "aria-label": "a" }} />
            </RowAtom>
            <GridAtom>
              {Array.from({ length: nSelects }, (_, index) => {
                return (
                  <RowAtom
                    key={index + 1}
                    justifyContent="space-between"
                    alignItems="center"
                    gap={2}
                  >
                    <SelectAtom
                      style={{ flex: 1, maxWidth: 140 }}
                      variant="linkStyle"
                      options={selectOptions}
                      placeholder="Novo lembrete"
                      onChangeCallback={() => {}}
                    />
                    <ButtonAtom
                      size="small"
                      adVariant="iconStyle"
                      onClick={() => {
                        setNSelects((prev) => prev - 1);
                      }}
                    >
                      <CloseRoundedIcon
                        style={{ color: "#A3ABB0", fontSize: 16 }}
                      />
                    </ButtonAtom>
                  </RowAtom>
                );
              })}
            </GridAtom>
            <ButtonAtom
              adVariant="linkStyle"
              onClick={() => {
                setNSelects((prev) => prev + 1);
              }}
            >
              Adicionar lembrete
            </ButtonAtom>
          </GridAtom>
        </GridAtom>
      }
      textBtn="Guardar"
      isLoading={false}
      onCallBack={() => {
        onCallBack();
        setCourier({ type: "dialog", isOpen: false });
      }}
    />
  );
};
