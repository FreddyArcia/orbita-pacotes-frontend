import { ButtonAtom, GridAtom, TableAtom } from "@/components/atoms";
import { colDefs } from "../../../lib/colDefs";
import { Add } from "@mui/icons-material";
import { FileData } from "@/api/packages/collections/type";
import { useFilesTab } from "./hooks/useFilesTab";

export const FilesTab = (props: {
  collection_uuid: string;
  data: Array<FileData>;
}) => {
  const {
    tableData, // Array<FileData> | []
    handleUpload,
    handleDelete,
    handleDownload,
    handleLoading,
  } = useFilesTab({ ...props });

  if (!props.data) {
    return;
  }

  return (
    <GridAtom pt={2} style={{ minHeight: 300 }} className="NOTSELECTITEMTABLE">
      <TableAtom
        filter={true}
        extraActionNode={
          <ButtonAtom
            adVariant="linkStyle"
            onClick={() => handleUpload()}
            startIcon={<Add />}
          >
            Adicionar ficheiro
          </ButtonAtom>
        }
        suppressSelection={true}
        rowData={tableData}
        mainColDefs={colDefs((action, key, calData) => {
          console.log("[TableAtom]", action, key, calData);
          if (action === "download") {
            handleLoading(true);
            handleDownload({
              ...calData,
              collection_uuid: props.collection_uuid,
            }).finally(() => handleLoading(false));
          }
          if (action === "delete") handleDelete(calData);
        })}
        onCellClicked={() => {}}
        tableStyle="list"
        length={5}
      />
    </GridAtom>
  );
};
