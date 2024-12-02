import {
  CardAtom,
  GridAtom,
  TabViewAtomV2,
  TabViewDataType,
} from "@/components/atoms";
import { FileData } from "@/api/packages/collections/type";
import "../style.css";
import { NotesTab } from "../molecules/NotesTab";
import { FilesTab } from "../molecules/filesTab";

const notesTabData = (
  uuid: string,
  notes: string,
  fileData: Array<FileData>,
  onCallBack: (newNote?: string) => void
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
      body: <FilesTab onCallBack={onCallBack} collection_uuid={uuid} data={fileData} />,
    },
  ];
};

export const NotesSection = ({
  uuid,
  notes,
  fileData,
  onCallBack,
}: {
  uuid: string;
  notes: string;
  fileData: Array<FileData>;
  onCallBack: (newNote?: string) => void;
}) => {
  return (
    <CardAtom className="AJA">
      <GridAtom p={2} style={{ minHeight: "100%" }}>
        <TabViewAtomV2
          data={notesTabData(uuid, notes, fileData, onCallBack)}
          ariaLabel="NotesSection"
          indexInit={0}
        />
      </GridAtom>
    </CardAtom>
  );
};
