import { ColumnAtom, RowAtom, SelectAtom, TextAtom } from "@/components/atoms";

import { stateOptions } from "../../../lib";
import { BudgetStatus } from "@/api/packages/collections/type";

export const SelectStateAction = ({
  currentState,
  onCallBack,
}: {
  currentState: BudgetStatus;
  onCallBack: (value: BudgetStatus) => void;
}) => {
  return (
    <ColumnAtom style={{ flex: "none", width: "auto" }}>
      <RowAtom alignItems="center" gap={1}>
        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <TextAtom style={{ color: "var(--hoverBtnColor)" }}>Estado:</TextAtom>
        </ColumnAtom>
        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <SelectAtom
            onChangeCallback={(value) => {
              onCallBack(value as BudgetStatus);
            }}
            options={stateOptions}
            defaultValue={currentState}
            variant="linkStyle"
          />
        </ColumnAtom>
      </RowAtom>
    </ColumnAtom>
  );
};
