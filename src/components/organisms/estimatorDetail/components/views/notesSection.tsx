import {
  CardAtom,
  GridAtom,
  InputTextAtom,
  TabViewAtomV2,
  TabViewDataType,
  TableAtom,
} from "@/components/atoms";
import { testFilesData } from "../../lib/testData";
import { defautColDefs } from "../../lib/defautColDefs";
import { downloadFile } from "@/utils";

const notesTabData: Array<TabViewDataType> = [
  {
    id: 1,
    header: "Notas",
    body: (
      <GridAtom pt={2} style={{ minHeight: "100%" }}>
        <InputTextAtom
          style={{ minHeight: 348 }}
          variant="ghost"
          multiline
          onChangeCallback={() => {}}
          placeholder="Escreva aqui as suas notas sobre esta coleção..."
        />
      </GridAtom>
    ),
  },
  {
    id: 2,
    header: "Ficheiros",
    body: (
      <GridAtom pt={2} style={{ minHeight: 300 }}>
        <TableAtom
          suppressSelection={true}
          rowData={testFilesData}
          mainColDefs={defautColDefs((action, key, data) => {
            if(action === 'download') {
              downloadFile(key, data.name)
            }
            console.log(action, key, data);
          })}
          onCellClicked={() => {}}
          tableStyle="list"
          length={5}
        />
      </GridAtom>
    ),
  },
];

export const NotesSection = () => {
  return (
    <CardAtom className="AJA">
      <GridAtom p={2} style={{ minHeight: "100%" }}>
        <TabViewAtomV2
          data={notesTabData}
          ariaLabel="NotesSection"
          indexInit={0}
        />
      </GridAtom>
    </CardAtom>
  );
};
