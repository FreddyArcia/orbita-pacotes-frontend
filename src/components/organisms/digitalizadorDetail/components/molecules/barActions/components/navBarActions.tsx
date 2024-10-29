import { ColumnAtom, RowAtom } from "@/components/atoms";
import { AddAction, DeleteAction, SendAction } from "../../../atoms";
import PdfGenerator from "@/components/organisms/pdfGenerator";
import { NavBarActionsProps } from "@/components/organisms/estimatorDetail/type";

export const NavBarActions = ({
  state,
  variant,
  collection_uuid,
  selectedItems,
  handleSelected,
  setSelectedItems,
  onCallBack,
}: NavBarActionsProps) => {
  return (
    <ColumnAtom style={{ flex: "none", width: "auto" }}>
      <RowAtom alignItems="center" gap={4}>
        {state !== "in-progress" && variant !== "selected-by-clients" ? (
          <ColumnAtom style={{ flex: "none", width: "auto" }}>
            <AddAction onCallBack={(action) => handleSelected(true, action)} />
          </ColumnAtom>
        ) : state !== "in-progress" ?(
          <ColumnAtom style={{ flex: "none", width: "auto" }}>
            <DeleteAction
              uuid={collection_uuid}
              action="delete-client-list"
              ids={selectedItems}
              onCallBack={(action) => handleSelected(false, action)}
            />
          </ColumnAtom>
        ): ''}
        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <SendAction />
        </ColumnAtom>

        <ColumnAtom style={{ flex: "none", width: "auto" }}>
          <PdfGenerator
            data={{}}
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
