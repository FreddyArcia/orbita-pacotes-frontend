import { GridAtom, TableAtom, TitleAtom } from "@/components/atoms";
import { colDefs } from "./data/colDefs";
// import testData from "./data/defaultResultApi.json";
import { useState } from "react";
import { AssociateCollectionActions } from "./components/associateCollectionActions";
import { AddCollectionForm } from "./components/AddCollectionForm";
import { ItemColectionDetail } from "./components/itemColectionDetail";
import { useAssociateCollection } from "./hooks/useAssociateCollection";
import {
  GetCollectionsData,
  ListCollectionsData,
} from "@/api/packages/collections/type";


export type CloseDialogType = "cancel" | "error" | "success" | "save";
export type CollectionActionType =
  | "associate"
  | "create"
  | "edit"
  | "move"
  | "duplicate";

export const AssociateCollection = ({
  bookingId,
  data,
  moveCollection,
  onlyAdd,
  action,
  onCallBack,
}: {
  bookingId?: string;
  data?: Partial<GetCollectionsData>;
  moveCollection?: boolean;
  onlyAdd?: boolean;
  action?: CollectionActionType;
  onCallBack: (action: CloseDialogType) => void;
}) => {
  const { gridData, itemSelected, setItemSelected, handleActions } =
    useAssociateCollection(bookingId, data, action, onCallBack);

  const [addNewColection, setAddNewColection] = useState(onlyAdd ?? false);

  if (addNewColection || onlyAdd) {
    return (
      <AddCollectionForm
        data={data}
        action={action ?? "create"}
        onlyAdd={onlyAdd}
        setAddNewColection={setAddNewColection}
        handleCloseDialog={handleActions}
      />
    );
  }

  return (
    <GridAtom gap={4} style={{ width: "100%" }}>
      {moveCollection ? (
        <GridAtom gap={2}>
          <GridAtom gap={1}>
            <TitleAtom type="h2">Mover de coleção</TitleAtom>
            <p>Selecione coleção para a qual pretende mover esta reserva.</p>
          </GridAtom>
          {gridData && <ItemColectionDetail data={gridData[0]} />}
        </GridAtom>
      ) : (
        <GridAtom>
          <TitleAtom type="h2">Associar a coleção</TitleAtom>
          <p>Selecione coleção para associar a esta reserva.</p>
        </GridAtom>
      )}
      <GridAtom>
        <TableAtom
          rowData={gridData}
          mainColDefs={colDefs()}
          tableStyle="list"
          length={5}
          filter
          onCellClicked={(e: { data: ListCollectionsData }) => {
            console.log("[EstimatorContent TableAtom]", e.data);
            setItemSelected(e.data);
          }}
        />
      </GridAtom>
      <AssociateCollectionActions
        action={action}
        itemSelected={itemSelected}
        setAddNewColection={setAddNewColection}
        handleCloseDialog={handleActions}
      />
    </GridAtom>
  );
};
