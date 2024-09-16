import {
  delete_collection_files,
  get_collection_file,
} from "@/api/packages/collections";
import { ButtonAtom, GridAtom, TableAtom } from "@/components/atoms";
import { ToDay, downloadFile } from "@/utils";
import { colDefs } from "../../lib/colDefs";
import { Add } from "@mui/icons-material";
import { FileUploader } from "../FileUploader";
import { useCourier } from "@/lib/CourierContext";
import {
  FileData,
  GetCollectionFileResponse,
  UploadCollectionFileResponse,
} from "@/api/packages/collections/type";
import { useState } from "react";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";

export const FilesTab = ({
  collection_uuid,
  data,
}: {
  collection_uuid: string;
  data: Array<FileData>;
}) => {
  const { courier, setCourier } = useCourier();
  const [tableData, setTableData] = useState<FileData[] | []>(data);
  const [loading, setLoading] = useState(false);

  const handleFileUploader = (
    action: string,
    uploadData?: UploadCollectionFileResponse
  ) => {
    if (action === "Go" && uploadData) {
      setTableData((prev) => {
        const newItem = {
          name: uploadData.file_path,
          uuid: uploadData.object_id,
          created_at: ToDay().date,
          bucket: "pacotes", // TODO: ESTO DEBE LLAGAR DESDE EL APY
        };
        return [...prev, newItem];
      });
      setTimeout(() => {
        setCourier({
          ...courier,
          isOpen: true,
          duration: 4000,
          type: "snackbar",
          severity: "success",
          message: "Ficheiros carregados com sucesso.",
        });
      }, 100);
    }
    setCourier({
      ...courier,
      isOpen: false,
      type: "dialog",
      size: "small",
    });
  };

  const handleUpload = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <GridAtom gap={4} style={{ width: "100%" }}>
          <FileUploader
            onCallBack={handleFileUploader}
            collection_uuid={collection_uuid}
          />
        </GridAtom>
      ),
    });
  };

  const handleDownload = (calData: {
    uuid: string;
    bucket: string;
    name: string;
  }) => {
    const preData = {
      collection_uuid: collection_uuid,
      object_id: calData.uuid,
      bucket_name: calData.bucket,
    };
    get_collection_file({ data: preData }).then((response) => {
      const repData = response.data as GetCollectionFileResponse;
      downloadFile(repData.signed_url, calData.name);
    });
  };

  const handleDelete = (calData: { uuid: string; bucket: string }) => {
    setCourier({
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: (
        <DialogTemplate
          isLoading={loading}
          textBtn="Eliminar"
          title="Eliminar ficheiro?"
          description="Esta ação será permanente."
          actionBtnColor="warning"
          onCancelBack={() => {
            setCourier({
              ...courier,
              isOpen: false,
              type: "dialog",
              size: "small",
            });
          }}
          onCallBack={() => {
            setLoading(true);
            const preData = {
              collection_uuid: collection_uuid,
              object_ids: [calData.uuid],
              bucket_name: calData.bucket,
            };
            delete_collection_files({ data: preData }).then((response) => {
              if (response) {
                setTableData((prev) =>
                  prev.filter((i) => i.uuid !== calData.uuid)
                );
                setTimeout(() => {
                  setLoading(false);
                  setCourier({
                    ...courier,
                    isOpen: true,
                    duration: 4000,
                    type: "snackbar",
                    severity: "success",
                    message: "Ficheiro eliminado com sucesso.",
                  });
                }, 100);
              }
              setCourier({
                ...courier,
                isOpen: false,
                type: "dialog",
                size: "small",
              });
            });
          }}
        />
      ),
    });
  };

  if (!data) {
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
          if (action === "download") handleDownload(calData);
          if (action === "delete") handleDelete(calData);
        })}
        onCellClicked={() => {}}
        tableStyle="list"
        length={5}
      />
    </GridAtom>
  );
};
