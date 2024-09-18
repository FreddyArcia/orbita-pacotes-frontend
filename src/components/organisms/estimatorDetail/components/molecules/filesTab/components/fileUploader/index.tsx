import { useState } from "react";
import { CircularProgress } from "@mui/material";
import {
  ButtonAtom,
  GridAtom,
  LabelAtom,
  RowAtom,
  TextAtom,
  TitleAtom,
} from "@/components/atoms";
import ClearIcon from "@mui/icons-material/Clear";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import {
  convertFile,
  formatFileSize,
  handleDragOver,
  handleDrop,
  handleFileChange,
} from "../../libs";
import { upload_collection_file } from "@/api/packages/collections";
import "./style.css";
import { UploadCollectionFileResponse } from "@/api/packages/collections/type";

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
        <GridAtom style={{ width: "100%" }} p={1}>
          <ul className="filesListUl">
            {files.map((file, index) => (
              <li className="filesListLi" key={index}>
                <RowAtom justifyContent="space-between" alignItems="center">
                  <RowAtom style={{ flex: 1 }} alignItems="center" gap={2}>
                    <InsertDriveFileIcon
                      style={{ fontSize: 24, color: "#78858C" }}
                    />
                    <GridAtom style={{ flex: 1 }}>
                      <TextAtom>{file.name}</TextAtom>
                      <TextAtom style={{ color: "#A3ABB0", fontSize: 14 }}>
                        {formatFileSize(file.size)}
                      </TextAtom>
                    </GridAtom>
                  </RowAtom>
                  <ButtonAtom
                    adVariant="ghostStyle"
                    style={{ padding: 8 }}
                    onClick={() => {
                      handleRemoveFile(file);
                    }}
                  >
                    <ClearIcon />
                  </ButtonAtom>
                </RowAtom>
              </li>
            ))}
          </ul>
        </GridAtom>
      ) : (
        <div
          className="onDropBox"
          onDrop={(event) => handleDrop(event, setFiles)}
          onDragOver={handleDragOver}
        >
          {loading ? (
            <CircularProgress />
          ) : (
            <LabelAtom htmlFor="upFile" style={{ textAlign: "center" }}>
              Arraste ou
              <span
                style={{
                  color: "#4992B1",
                  textDecoration: "underline",
                  display: "block",
                }}
              >
                carregue documentos
              </span>
            </LabelAtom>
          )}
        </div>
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
