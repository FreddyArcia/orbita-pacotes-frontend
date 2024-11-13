import { useEffect, useRef, useState } from "react";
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
import { docs_to_json } from "@/api/packages/digitizers";
import { v4 } from "uuid";
import { clearStrings } from "@/utils";

const inputRadioData = [
  {
    option: "Cada documento é uma reserva diferente",
    value: "oneByOne",
  },
  {
    option: "Todos os documentos são da mesma reserva",
    value: "allByOne",
  },
];

export const FileUploader = ({
  onCallBack,
}: {
  onCallBack: (
    action: CloseDialogType,
    uploadData?: UploadCollectionFileResponse
  ) => void;
}) => {
  const [files, setFiles] = useState<File[]>([]);
  const [allByOne, setAllByOne] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sameRequestUuid, setSameRequestUuid] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleRemoveFile = (fileToRemove: File) => {
    setFiles((prevFiles) =>
      prevFiles.filter((file) => file.name !== fileToRemove.name)
    );
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  useEffect(() => {
    allByOne ? setSameRequestUuid(v4()) : setSameRequestUuid(null);
  }, [allByOne]);

  const handleUploadAllFiles = async () => {
    setLoading(true);
    for (const file of files) {
      const fileData = await convertFile(file, "base64");
      const preData = {
        request_uuid: allByOne ? sameRequestUuid ?? v4() : v4(),
        file_data: fileData as string,
        file_name: clearStrings(file.name.split(".")[0]),
        file_size: file.size,
        file_type: file.type,
        number_of_files: allByOne ? files.length : 1,
      };
      await docs_to_json(preData).then((response) => {
        const newItemFile = response as any;
        onCallBack("save", newItemFile);
      });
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
          defaultValue="oneByOne"
          options={inputRadioData}
          onChangeCallback={(value) => {
            if (value === "allByOne") {
              setAllByOne(true);
            } else {
              setAllByOne(false);
            }
          }}
        />
      </GridAtom>
      <input
        type="file"
        onChange={(event) => handleFileChange(event, setFiles)}
        multiple
        disabled={loading}
        className="hiddenImputFile"
        ref={fileInputRef}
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
