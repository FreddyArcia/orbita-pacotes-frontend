import {
  ButtonAtom,
  ColumnAtom,
  GridAtom,
  RowAtom,
  SelectAtom,
  TextAtom,
  TitleAtom,
} from "@/components/atoms";

import { stateOptions } from "../../../lib";
import { BudgetStatus } from "@/api/packages/collections/type";
import { update_collection_state } from "@/api/packages/collections";
import { useCourier } from "@/lib/CourierContext";
import { useState } from "react";

export const SelectStateAction = ({
  uuid,
  currentState,
  onCallBack,
}: {
  uuid: string;
  currentState: BudgetStatus;
  onCallBack: (value: BudgetStatus) => void;
}) => {
  const [defaultValue, setDefaultValue] = useState(currentState);
  const { courier, setCourier } = useCourier();
  const handleCloseDialog = (action: string) => {
    if (action === "ok") {
      setTimeout(() => {
        setCourier({
          ...courier,
          isOpen: true,
          duration: 4000,
          type: "snackbar",
          severity: "success",
          message: "O estado da coleção foi atualizado",
        });
      }, 100);
    }
    setCourier({
      ...courier,
      isOpen: false,
      type: "dialog",
      size: "small",
    });
  };
  const handleChangeState = (value: BudgetStatus) => {
    setCourier({
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: (
        <GridAtom gap={4} style={{ width: "100%" }}>
          <GridAtom gap={1}>
            <TitleAtom type="h2">Deseja alterar estado?</TitleAtom>
            <TextAtom>Destaques do estado pendente serão perdidos.</TextAtom>
          </GridAtom>
          <RowAtom justifyContent="space-between" gap={2}>
            <ButtonAtom
              variant="outlined"
              className="linkStyle"
              style={{ flex: "initial", minWidth: 100 }}
              onClick={() => {
                setDefaultValue(currentState)
                handleCloseDialog("cancel");
              }}
            >
              Cancelar
            </ButtonAtom>
            <ButtonAtom
              style={{ flex: "initial", minWidth: 100 }}
              size="small"
              onClick={() => {
                if (uuid) {
                  update_collection_state({
                    data: { collection_uuid: uuid, new_state: value },
                  }).then((response) => {
                    const data: boolean = response.data as boolean;
                    if (data === true) {
                      onCallBack(value as BudgetStatus);
                      handleCloseDialog("ok");
                    }
                  });
                }
              }}
            >
              Alterar estado
            </ButtonAtom>
          </RowAtom>
        </GridAtom>
      ),
    });
  };
  return (
    <ColumnAtom style={{ flex: "none", width: "auto" }}>
      <RowAtom alignItems="center" gap={1}>
        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <TextAtom style={{ color: "var(--hoverBtnColor)" }}>Estado:</TextAtom>
        </ColumnAtom>
        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <SelectAtom
            onChangeCallback={(value) => {
              handleChangeState(value as BudgetStatus);
              setDefaultValue(value as BudgetStatus);
            }}
            options={stateOptions}
            defaultValue={defaultValue}
            variant="linkStyle"
          />
        </ColumnAtom>
      </RowAtom>
    </ColumnAtom>
  );
};
