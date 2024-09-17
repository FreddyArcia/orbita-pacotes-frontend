import { InputCheckBoxAtom } from "@/components/atoms";
import ColumnAtom from "@/components/atoms/column";
import RowAtom from "@/components/atoms/row";
import PdfGenerator from "../../../pdfGenerator";
import { useEffect, useMemo, useState } from "react";
import { CollectionListVariant } from "./collectionList";
import { AddAction, DeleteAction, SendAction } from "../atoms/actions";
import {
  AvaReq_Collections,
  BudgetStatus,
} from "@/api/packages/collections/type";
import { update_collection_selected_searched_packages } from "@/api/packages/collections";

export type BarActionsType =
  | "delete-client-list"
  | "delete-item-collection"
  | "delete-collection"
  | "deactivate-booking"
  | "add-client-list"
  | "see-package-details"
  | "cancel"
  | "reload";

export const BarActions = ({
  collection_uuid,
  selectedItems,
  data,
  variant,
  setSelectedItems,
  onCallBack,
  state,
}: {
  collection_uuid: string;
  selectedItems: string[];
  data: Array<AvaReq_Collections>;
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
      const newData: Array<string> = data.map(
        (i) => i.availability_request_uuid ?? ""
      );
      setSelectedItems(newData);
      setAllSelected(true);
    }
  };

  const handleSelectedSearched = (
    selected: boolean,
    action: BarActionsType
  ) => {
    const prevData = {
      collection_uuid,
      availability_request_uuids: selectedItems,
      selected: selected,
    };

    update_collection_selected_searched_packages({
      data: prevData,
    }).then((response) => {
      if (response) {
        setSelectedItems([]);
        onCallBack(selectedItems, action);
      }
    });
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
                  onCallBack={(action) => handleSelectedSearched(true, action)}
                />
              </ColumnAtom>
            )}
            {variant === "selected-by-clients" && (
              <ColumnAtom style={{ flex: "none", width: "auto" }}>
                <DeleteAction
                  uuid={collection_uuid}
                  action="delete-client-list"
                  onCallBack={(action) => handleSelectedSearched(false, action)}
                />
              </ColumnAtom>
            )}
            <ColumnAtom style={{ flex: "none", width: "auto" }}>
              <SendAction />
            </ColumnAtom>

            <ColumnAtom style={{ flex: "none", width: "auto" }}>
              <PdfGenerator
                data={{}}
                type="BookingDetail"
                variant="outlined-icon"
              />
            </ColumnAtom>

            <ColumnAtom style={{ flex: "none", width: "auto" }}>
              <DeleteAction
                uuid={collection_uuid}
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
