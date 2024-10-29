import { ColumnAtom, RowAtom, SelectAtom, TextAtom } from "@/components/atoms";
import { stateOptions } from "../../../lib";
import { BudgetStatus } from "@/api/packages/collections/type";
import { update_collection_state } from "@/api/packages/collections";
import { useCourier } from "@/lib/CourierContext";
import { useState } from "react";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";

export const SelectStateAction = ({
  uuid,
  currentState,
  onCallBack,
  color,
}: {
  uuid: string;
  currentState: BudgetStatus;
  onCallBack: (value: BudgetStatus) => void;
  color?: string;
}) => {
  const [defaultValue, setDefaultValue] = useState(currentState);
  const { courier, setCourier } = useCourier();
  const [loading, setLoading] = useState(false);

  const handleCloseDialog = (action: string) => {
    if (action === "ok") {
      setTimeout(() => {
        setCourier({
          ...courier,
          isOpen: true,
          duration: 7000,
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
        <DialogTemplate
          isLoading={loading}
          title="Deseja alterar estado?"
          description="Destaques do estado pendente serão perdidos."
          textBtn="Alterar estado"
          onCancelBack={() => {
            setDefaultValue(currentState);
            handleCloseDialog("cancel");
          }}
          onCallBack={() => {
            setLoading(true);
            if (uuid) {
              update_collection_state({
                data: { collection_uuid: uuid, new_state: value },
              }).then((response) => {
                const data: boolean = response.data as boolean;
                if (data === true) {
                  onCallBack(value as BudgetStatus);
                  handleCloseDialog("ok");
                }
                setLoading(false);
              });
            }
          }}
        />
      ),
    });
  };

  return (
    <RowAtom
      alignItems="center"
      gap={1}
      style={{
        pointerEvents: currentState === "inactive" ? "none" : "auto",
        color: color,
        width: "100%",
        justifyContent: "flex-start",
        padding: '0 16px',
      }}
    >
      <ColumnAtom style={{ flex: "none", width: "auto" }}>
        <TextAtom
          style={{
            color:
              currentState === "inactive"
                ? "#C7C7CA"
                : color ?? "var(--hoverBtnColor)",
          }}
        >
          Estado: {currentState === "inactive" ? "Inativo" : ""}
        </TextAtom>
      </ColumnAtom>
      <ColumnAtom style={{ flex: "none", width: "auto" }}>
        <SelectAtom
          disabled={currentState === "inactive"}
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
  );
};
