import {
  FileData,
  UploadCollectionFileResponse,
} from "@/api/packages/collections/type";
import { GridAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";
import { ToDay } from "@/utils";
import { useState } from "react";
import { FileUploader } from "../components/fileUploader";
import { delete_collection_files } from "@/api/packages/collections";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import { handleDownload } from "../libs";

export const useFilesTab = ({
  onCallBack,
  collection_uuid,
  data,
}: {
  onCallBack: (newNote?: string) => void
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
          bucket: uploadData.bucket_name ?? "pacotes", // TODO: ESTO DEBE LLAGAR DESDE EL APY
        };
        return [...prev, newItem];
      });
      setTimeout(() => {
        setCourier({
          ...courier,
          isOpen: true,
          type: "snackbar",
          severity: "success",
          message: "Ficheiros carregados com sucesso.",
        });
        onCallBack()
      }, 100);
    }
    setCourier({
      ...courier,
      isOpen: false,
      type: "dialog",
      size: "small",
    });
  };

  const handleLoading = (loading: boolean) => {
    setCourier({
      ...courier,
      isOpen: loading,
      type: "loading",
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

  const handleDialogOnCallBack = (calData: {
    uuid: string;
    bucket: string;
  }) => {
    setLoading(true);
    const preData = {
      collection_uuid: collection_uuid,
      object_ids: [calData.uuid],
      bucket_name: calData.bucket,
    };
    delete_collection_files({ data: preData }).then((response) => {
      if (response) {
        setTableData((prev) => prev.filter((i) => i.uuid !== calData.uuid));
        setTimeout(() => {
          setLoading(false);
          setCourier({
            ...courier,
            isOpen: true,
            duration: 7000,
            type: "snackbar",
            severity: "success",
            message: "Ficheiro eliminado com sucesso.",
          });
          onCallBack()
        }, 100);
      }
      setCourier({
        ...courier,
        isOpen: false,
        type: "dialog",
        size: "small",
      });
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
          onCallBack={() => handleDialogOnCallBack(calData)}
        />
      ),
    });
  };

  return {
    tableData,
    handleUpload,
    handleDelete,
    handleDownload,
    handleLoading,
  };
};
