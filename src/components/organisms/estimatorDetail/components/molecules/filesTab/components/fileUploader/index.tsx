import { useState } from "react";
import { CircularProgress } from "@mui/material";
import {
  ButtonAtom,
  GridAtom,
  RowAtom,
  TextAtom,
  TitleAtom,
} from "@/components/atoms";
import { convertFile, handleDragOver, handleFileChange } from "../../libs";
import { upload_collection_file } from "@/api/packages/collections";
import "./style.css";
import { UploadCollectionFileResponse } from "@/api/packages/collections/type";
import { DragAndDropArea } from "../dragAndDropArea";
import { FilesToUpload } from "../filesToUpload";

export const FileUploader = ({
  onCallBack,
  collection_uuid,
}: {
  onCallBack: (
    action: string,
    uploadData?: UploadCollectionFileResponse
  ) => void;
  collection_uuid: string;
}) => {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);

  const handleRemoveFile = (fileToRemove: File) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file !== fileToRemove));
  };

  const handleUploadAllFiles = async () => {
    setLoading(true);
    for (const file of files) {
      const fileData = await convertFile(file, "base64");
      const preData = {
        collection_uuid: collection_uuid,
        file_data: fileData as string,
        file_name: file.name,
      };
      await upload_collection_file({ data: preData }).then((response) => {
        const newItemFile = response.data as UploadCollectionFileResponse;
        onCallBack("Go", newItemFile);
      });
    }
    setFiles([]);
    setLoading(false);
  };

  return (
    <GridAtom gap={4} style={{ overflow: "hidden" }}>
      <GridAtom gap={1}>
        <TitleAtom type="h2">Carregar ficheiros</TitleAtom>
        <TextAtom>
          Carregue ficheiros que pretenda associar a esta coleção.
        </TextAtom>
      </GridAtom>
      <input
        type="file"
        onChange={(event) => handleFileChange(event, setFiles)}
        multiple
        disabled={loading}
        className="hiddenImputFile"
        id="upFile"
      />

      {files.length > 0 ? (
        <FilesToUpload files={files} handleRemoveFile={handleRemoveFile} />
      ) : (
        <DragAndDropArea
          loading={loading}
          setFiles={setFiles}
          handleDragOver={handleDragOver}
        />
      )}
      <RowAtom gap={2} justifyContent="flex-end">
        <ButtonAtom
          adVariant="linkStyle"
          onClick={() => {
            onCallBack("cancel");
          }}
        >
          Cancelar
        </ButtonAtom>
        <ButtonAtom
          onClick={handleUploadAllFiles}
          disabled={files.length === 0 || loading}
        >
          {loading ? <CircularProgress size={24} /> : "Guardar"}
        </ButtonAtom>
      </RowAtom>
    </GridAtom>
  );
};
