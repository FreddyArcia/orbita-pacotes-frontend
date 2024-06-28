import { GridAtom, TableAtom, TitleAtom } from "@/components/atoms";
import { defautColDefs } from "./data/defautColDefs";
import testData from "./data/defaultResultApi.json";
import { useState } from "react";
import { AssociateCollectionActions } from "./components/associateCollectionActions";
import { AddCollectionForm } from "./components/AddCollectionForm";
import { ItemColectionDetail } from "./components/itemColectionDetail";
export interface TableDataProps {
  id?: number;
  name?: string;
  customer?: string;
  date_created?: string;
  stage?: string;
}
export const AssociateCollection = ({
  moveCollection,
}: {
  moveCollection?: boolean;
}) => {
  const [addNewColection, setAddNewColection] = useState(false);
  const [itemSelected, setItemSelected] = useState<TableDataProps | null>(null);

  if (addNewColection) {
    return <AddCollectionForm setAddNewColection={setAddNewColection} />;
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
          <TitleAtom type="h2">Associar a coleção</TitleAtom>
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
        itemSelected={itemSelected}
        setAddNewColection={setAddNewColection}
      />
    </GridAtom>
  );
};
