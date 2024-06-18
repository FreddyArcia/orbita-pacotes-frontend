import { GridAtom, TableAtom, TitleAtom } from "@/components/atoms";
import { defautColDefs } from "./data/defautColDefs"
import testData from "./data/defaultResultApi.json";
import { useState } from "react";
import { AssociateCollectionActions } from "./associateCollectionActions";
import { AddCollectionForm } from "./AddCollectionForm";
export interface TableDataProps {
  id?: number;
  name?: string;
  customer?: string;
  date_created?: string;
  stage?: string;
}
export const AssociateCollection = () => {
  const [addNewColection, setAddNewColection] = useState(false);
  const [itemSelected, aetItemSelected] = useState<TableDataProps | null>(null);


  if (addNewColection) {
    return <AddCollectionForm setAddNewColection={setAddNewColection} />;
  }

  return (
    <GridAtom gap={4} style={{ width: "100%" }}>
      <GridAtom>
        <TitleAtom type="h2">Associar a coleção</TitleAtom>
        <p>Selecione coleção para associar a esta reserva.</p>
      </GridAtom>
      <GridAtom>
        <TableAtom
          rowData={testData}
          mainColDefs={defautColDefs()}
          tableStyle="list"
          length={5}
          filter
          onCellClicked={(e : {data: TableDataProps}) => {
            console.log("[EstimatorContent TableAtom]", e.data);
            aetItemSelected(e.data)
          }}
        />
      </GridAtom>
      <AssociateCollectionActions itemSelected={itemSelected} setAddNewColection={setAddNewColection} />
    </GridAtom>
  );
};
