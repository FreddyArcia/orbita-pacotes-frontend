import {
  ButtonAtom,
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
import { useEffect, useState } from "react";
import { update_collection_notes } from "@/api/packages/collections";

const NotesTab = ({
  uuid,
  notes,
  onCallBack,
}: {
  uuid: string;
  notes: string;
  onCallBack: (value: string) => void;
}) => {
  const [noteData, setNoteData] = useState<string>(notes);
  const [noteIsDifferent, setNoteIsDifferent] = useState<boolean>(false);

  const handleUpdateNotes = () => {
    setNoteIsDifferent(false);
    update_collection_notes({
      data: { collection_uuid: uuid, notes: noteData },
    }).then(() => onCallBack(noteData));
  };

  const handleDifferent = (value: string) => {
    if (value !== notes) {
      setNoteIsDifferent(true);
    } else {
      setNoteIsDifferent(false);
    }
  };

  useEffect(() => {
    handleDifferent(noteData);
  }, [noteData]);

  return (
    <GridAtom pt={2} style={{ minHeight: "100%" }}>
      <InputTextAtom
        style={{ minHeight: 312 }}
        variant="ghost"
        multiline
        defaultValue={noteData}
        onChangeCallback={(value) => {
          setNoteData(value as string);
        }}
        placeholder="Escreva aqui as suas notas sobre esta coleção..."
      />
      <ButtonAtom
        variant="outlined"
        disabled={!noteIsDifferent}
        onClick={handleUpdateNotes}
      >
        Guardar
      </ButtonAtom>
    </GridAtom>
  );
};

const notesTabData = (
  uuid: string,
  notes: string,
  onCallBack: (value: string) => void
): Array<TabViewDataType> => {
  return [
    {
      id: 1,
      header: "Notas",
      body: <NotesTab onCallBack={onCallBack} uuid={uuid} notes={notes} />,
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
              if (action === "download") {
                downloadFile(key, data.name);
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
};

export const NotesSection = ({
  uuid,
  notes,
  onCallBack,
}: {
  uuid: string;
  notes: string;
  onCallBack: (value: string) => void;
}) => {
  return (
    <CardAtom className="AJA">
      <GridAtom p={2} style={{ minHeight: "100%" }}>
        <TabViewAtomV2
          data={notesTabData(uuid, notes, onCallBack)}
          ariaLabel="NotesSection"
          indexInit={0}
        />
      </GridAtom>
    </CardAtom>
  );
};
