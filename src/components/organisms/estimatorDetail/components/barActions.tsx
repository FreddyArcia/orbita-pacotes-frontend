import { InputCheckBoxAtom } from "@/components/atoms";
import ColumnAtom from "@/components/atoms/column";
import RowAtom from "@/components/atoms/row";
import PdfGenerator from "../../pdfGenerator";
import { FullPackageData } from "@/api/packages/type";
import { useEffect, useMemo, useState } from "react";
import { BudgetStatus } from "./header";
import { CollectionListVariant } from "./collectionList";
import { AddAction, SendAction, DeleteAction } from "./actions";

export type BarActionsType =
  | "delete-collection"
  | "delete-item-collection"
  | "add-client-list"
  | "delete-client-list"
  | "cancel";

export const BarActions = ({
  selectedItems,
  data,
  variant,
  setSelectedItems,
  onCallBack,
  state,
}: {
  selectedItems: string[];
  data: FullPackageData[];
  variant: CollectionListVariant;
  setSelectedItems: React.Dispatch<React.SetStateAction<string[]>>;
  state: BudgetStatus;
  onCallBack: (ids: Array<string>, action: BarActionsType) => void;
}) => {
  const nSelectedItems = useMemo(() => selectedItems.length, [selectedItems]);
  const nItems = useMemo(() => data.length, [data]);
  
  const [allSelected, setAllSelected] = useState(nSelectedItems === nItems);

  useEffect(() => setAllSelected(nSelectedItems === nItems), [nSelectedItems]);

  const handleChangeSelectAllItems = () => {
    if (allSelected) {
      setSelectedItems([]);
      setAllSelected(false);
    } else {
      const newData: Array<string> = data.map((i) => i.uuid_id ?? "");
      setSelectedItems(newData);
      setAllSelected(true);
    }
  };

  return (
    <RowAtom alignItems="center" gap={4} style={{ minHeight: 40 }}>
      <ColumnAtom style={{ flex: "none", width: "auto" }}>
        <InputCheckBoxAtom
          defaultValue={allSelected ? "selected" : ""}
          onChangeCallback={handleChangeSelectAllItems}
          name="Selecionar todas as opções"
          options={[
            {
              value: "selected",
              option: allSelected
                ? "Anular a seleção"
                : "Selecionar todas as opções",
            },
          ]}
        />
      </ColumnAtom>
      {nSelectedItems !== 0 && (
        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <RowAtom alignItems="center" gap={4}>
            {state !== "in-progress" && variant !== "selected-by-clients" && (
              <ColumnAtom style={{ flex: "none", width: "auto" }}>
                <AddAction
                  onCallBack={(action) => {
                    setSelectedItems([]);
                    onCallBack(selectedItems, action);
                  }}
                />
              </ColumnAtom>
            )}
            {state !== "in-progress" && variant === "selected-by-clients" && (
              <ColumnAtom style={{ flex: "none", width: "auto" }}>
                <DeleteAction
                  action="delete-client-list"
                  onCallBack={(action) => {
                    setSelectedItems([]);
                    onCallBack(selectedItems, action);
                  }}
                />
              </ColumnAtom>
            )}
            {state === "in-progress" && (
              <ColumnAtom style={{ flex: "none", width: "auto" }}>
                <SendAction />
              </ColumnAtom>
            )}
            {variant !== "selected-by-clients" && <ColumnAtom style={{ flex: "none", width: "auto" }}>
              <PdfGenerator
                data={{}}
                type="BookingDetail"
                variant="outlined-icon"
              />
            </ColumnAtom>}
            <ColumnAtom style={{ flex: "none", width: "auto" }}>
              <DeleteAction
                action="delete-item-collection"
                onCallBack={(action) => {
                  setSelectedItems([]);
                  onCallBack(selectedItems, action);
                }}
              />
            </ColumnAtom>
          </RowAtom>
        </ColumnAtom>
      )}
    </RowAtom>
  );
};
