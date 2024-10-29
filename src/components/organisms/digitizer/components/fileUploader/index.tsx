import { useState } from "react";
import { CircularProgress } from "@mui/material";
import {
  ButtonAtom,
  GridAtom,
  RowAtom,
  TextAtom,
  TitleAtom,
} from "@/components/atoms";
import "./style.css";
import { UploadCollectionFileResponse } from "@/api/packages/collections/type";
import { DragAndDropArea } from "./dragAndDropArea";
import { FilesToUpload } from "./filesToUpload";
import {
  convertFile,
  handleDragOver,
  handleFileChange,
} from "@/lib/fileFieldUtils";
import { CloseDialogType } from "@/components/molecules/associateReserveCollection";
import InputRadioAtom from "@/components/atoms/inputRadio";

export const FileUploader = ({
  onCallBack,
}: {
  onCallBack: (
    action: CloseDialogType,
    uploadData?: UploadCollectionFileResponse
  ) => void;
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
      // const preData = {
      //   file_data: fileData as string,
      //   file_name: file.name,
      // };
      // await upload_collection_file({ data: preData }).then((response) => {
      //   const newItemFile = response.data as UploadCollectionFileResponse;
      //   onCallBack("Go", newItemFile);
      // });
      console.log("[fileData]", { fileData });
    }
    setFiles([]);
    setLoading(false);
  };

  return (
    <GridAtom gap={4} style={{ overflow: "hidden" }}>
      <GridAtom gap={1}>
        <TitleAtom type="h2">Carregar ficheiros de reserva</TitleAtom>
        <TextAtom>
          Carregue ficheiros de reservas que pretenda transferir para o sistema.
        </TextAtom>
      </GridAtom>
      <GridAtom gap={1}>
        <TextAtom>
          <strong>
            Selecione a opção que melhor descreve os seus documentos de reserva
          </strong>
        </TextAtom>
        <InputRadioAtom
          id="booking-type"
          name="booking-type"
          defaultValue="one-by-booking"
          options={[
            {
              option: "Cada documento é uma reserva diferente",
              value: "one-by-booking",
            },
            {
              option: "Todos os documentos são da mesma reserva",
              value: "all-by-one-booking",
            },
          ]}
          onChangeCallback={()=>{}}
        />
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
