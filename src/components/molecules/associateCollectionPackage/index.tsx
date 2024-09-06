import { GridAtom, TableAtom, TitleAtom } from "@/components/atoms";
import { defautColDefs } from "./data/defautColDefs";
import testData from "./data/defaultResultApi.json";
import { useState } from "react";
import { AssociateCollectionActions } from "./components/associateCollectionActions";
import { AddCollectionForm } from "./components/AddCollectionForm";
import { ItemColectionDetail } from "./components/itemColectionDetail";
import { useCourier } from "@/lib/CourierContext";
import { GetCollectionsData } from "@/api/packages/collections/type";

export interface TableDataProps {
  id?: number;
  name?: string;
  customer?: string;
  date_created?: string;
  stage?: string;
}

export type CloseDialogType = "cancel" | "error" | "success" | "save";
export type CollectionActionType =
  | "associate"
  | "create"
  | "edit"
  | "move"
  | "duplicate";

export const AssociateCollection = ({
  data,
  moveCollection,
  onlyAdd,
  action,
  onCallBack,
}: {
  data?: Partial<GetCollectionsData>;
  moveCollection?: boolean;
  onlyAdd?: boolean;
  action?: CollectionActionType;
  onCallBack: (action: CloseDialogType) => void;
}) => {
  const [addNewColection, setAddNewColection] = useState(onlyAdd ?? false);
  const [itemSelected, setItemSelected] = useState<TableDataProps | null>(null);

  const { courier, setCourier } = useCourier();

  const handleCloseDialog = (actionDialog: CloseDialogType) => {
    onCallBack(actionDialog);
    if (actionDialog === "success") {
      setTimeout(() => {
        setCourier({
          ...courier,
          isOpen: true,
          duration: 3000,
          type: "snackbar",
          severity: "success",
          message: `Coleção ${
            action === "create"
              ? "criada"
              : action === "edit"
              ? "editada"
              : "duplicada"
          } com sucesso.`,
        });
      }, 100);
    }
    setCourier({
      ...courier,
      isOpen: false,
      type: "dialog",
    });
  };

  if (addNewColection || onlyAdd) {
    return (
      <AddCollectionForm
        data={data}
        action={action ?? "create"}
        onlyAdd={onlyAdd}
        setAddNewColection={setAddNewColection}
        handleCloseDialog={handleCloseDialog}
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
          <ItemColectionDetail data={testData[0]} />
        </GridAtom>
      ) : (
        <GridAtom>
          <TitleAtom type="h2">Associar a coleção 1</TitleAtom>
          <p>Selecione coleção para associar a esta reserva.</p>
        </GridAtom>
      )}
      <GridAtom>
        <TableAtom
          rowData={testData}
          mainColDefs={defautColDefs()}
          tableStyle="list"
          length={5}
          filter
          onCellClicked={(e: { data: TableDataProps }) => {
            console.log("[EstimatorContent TableAtom]", e.data);
            setItemSelected(e.data);
          }}
        />
      </GridAtom>
      <AssociateCollectionActions
        action={action}
        itemSelected={itemSelected}
        setAddNewColection={setAddNewColection}
        handleCloseDialog={handleCloseDialog}
      />
    </GridAtom>
  );
};
