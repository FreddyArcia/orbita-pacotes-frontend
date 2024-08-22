import {
  ButtonAtom,
  CardAtom,
  IconGoBack,
  SelectAtom,
  TitleAtom,
} from "@/components/atoms";
import ColumnAtom from "@/components/atoms/column";
import RowAtom from "@/components/atoms/row";
import InsertDriveFileRoundedIcon from "@mui/icons-material/InsertDriveFileRounded";
import { stateOptions } from "../lib";
import { useState } from "react";
import TextAtom from "@/components/atoms/text";
import { DeleteAction } from "./actions/deleteAction";
import { DuplicateAction } from "./actions/duplicateAction";
import { EditAction } from "./actions/editAction";
import { DeactivateAction } from "./actions/deactivateAction";
import { navigateTo } from "@/utils";

export type BudgetStatus = "in-progress" | "sent" | "pending" | "reserved";

export const Header = ({
  state,
  onCallBack,
}: {
  onCallBack: (newState: BudgetStatus) => void;
  state: BudgetStatus;
}) => {
  const [actualState, setActualState] = useState<BudgetStatus>(state);

  const handleStateSelect = (value: BudgetStatus) => {
    onCallBack(value);
    setActualState(value);
  };
  return (
    <CardAtom>
      <RowAtom gap={4} p={2} pr={3} pl={3}>
        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <TitleAtom startIcon={<IconGoBack url="/estimator" />} type="h1">
            Detalhes de coleção
          </TitleAtom>
        </ColumnAtom>
        <ColumnAtom flex={1}>
          <RowAtom gap={6} justifyContent="flex-end">
            <ColumnAtom style={{ flex: "none", width: "auto" }}>
              <RowAtom alignItems="center" gap={1}>
                <ColumnAtom style={{ flex: "none", width: "auto" }}>
                  <TextAtom style={{ color: "var(--hoverBtnColor)" }}>
                    Estado:
                  </TextAtom>
                </ColumnAtom>
                <ColumnAtom style={{ flex: "none", width: "auto" }}>
                  <SelectAtom
                    onChangeCallback={(value) => {
                      handleStateSelect(value as BudgetStatus);
                    }}
                    options={stateOptions}
                    defaultValue={actualState}
                    variant="linkStyle"
                  />
                </ColumnAtom>
              </RowAtom>
            </ColumnAtom>
            <ButtonAtom
              startIcon={
                <InsertDriveFileRoundedIcon
                  style={{ color: "var(--mainBtnColor)" }}
                />
              }
              onClick={() => {}}
              adVariant="linkStyle"
              style={{ textDecoration: "none", fontWeight: 400 }}
            >
              Notas e Ficheiros
            </ButtonAtom>

            <EditAction />
            <DuplicateAction />
            <DeactivateAction />
            <DeleteAction
              action='delete-collection'
              onCallBack={() => {
                navigateTo("/estimator");
              }}
            />
          </RowAtom>
        </ColumnAtom>
      </RowAtom>
    </CardAtom>
  );
};
