import { ColumnAtom, RowAtom } from "@/components/atoms";
import { AddAction, DeleteAction, SendAction } from "../../../atoms";
import PdfGenerator from "@/components/organisms/pdfGenerator";
import { NavBarActionsProps } from "@/components/organisms/estimatorDetail/type";
import { useMemo } from "react";

export const NavBarActions = ({
  state,
  variant,
  collection_uuid,
  selectedItems,
  collectionsData,
  handleSelected,
  setSelectedItems,
  onCallBack,
}: NavBarActionsProps) => {
  const localSelectedData = useMemo(() => {

    const filterData = collectionsData.filter((b) =>
      selectedItems.includes(b.availability_request_uuid)
    );
    const selectedData = filterData.map((i) => i.selected_data);
    console.log("[NavBarActions]", selectedData, selectedItems);
    return selectedData;
  }, [collectionsData, selectedItems]);

  return (
    <ColumnAtom style={{ flex: "none", width: "auto" }}>
      <RowAtom alignItems="center" gap={4}>
        {state !== "in-progress" && variant !== "selected-by-clients" ? (
          <ColumnAtom style={{ flex: "none", width: "auto" }}>
            <AddAction onCallBack={(action) => handleSelected(true, action)} />
          </ColumnAtom>
        ) : state !== "in-progress" ? (
          <ColumnAtom style={{ flex: "none", width: "auto" }}>
            <DeleteAction
              uuid={collection_uuid}
              action="delete-client-list"
              ids={selectedItems}
              onCallBack={(action) => handleSelected(false, action)}
            />
          </ColumnAtom>
        ) : (
          ""
        )}
        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <SendAction dataList={localSelectedData} type="PackgeDetails" />
        </ColumnAtom>

        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <PdfGenerator
            dataList={localSelectedData}
            type="PackgeDetails"
            variant="outlined-icon"
          />
        </ColumnAtom>

        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <DeleteAction
            uuid={collection_uuid}
            action="delete-item-collection"
            ids={selectedItems}
            onCallBack={(action) => {
              setSelectedItems([]);
              onCallBack(selectedItems, action);
            }}
          />
        </ColumnAtom>
      </RowAtom>
    </ColumnAtom>
  );
};
