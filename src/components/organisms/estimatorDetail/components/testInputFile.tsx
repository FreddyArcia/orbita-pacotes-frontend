import { executeWorkspaceScript } from "@/utils";
import React, { useEffect, useState } from "react";

// Refactorizar este componente para que pueda enviar varios ficheros, de manera optimista y terminar las vistas pendientes (detalle de paquete y asignacion de registros a la colección)

const FileUploader: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);

  const convertFile = async (
    file: File,
    convertTo: string
  ): Promise<string | ArrayBuffer | null> => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        let result = reader.result;
        if (convertTo === "base64" && typeof result === "string") {
          const base64Data = result.split(",")[1];
          resolve(base64Data);
        } else {
          resolve(result);
        }
      };
      switch (convertTo) {
        case "buffer":
          reader.readAsArrayBuffer(file);
          break;
        case "binary":
          reader.readAsBinaryString(file);
          break;
        case "base64":
          reader.readAsDataURL(file);
          break;
        case "text":
          reader.readAsText(file);
          break;
      }
    });
  };

  const upLoadFile = async (data: any): Promise<any> => {
    try {
      const response: any = await executeWorkspaceScript(
        `u/automacao/test_files`,
        {
          collection_uuid: "",
          file_name: "",
          file_data: data,
        }
      );

      return response;
    } catch {
      console.error("Error");
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const selectedFile = event.target.files[0];
      setFile(selectedFile);
      convertFile(selectedFile, "base64").then((res) => {
        console.log("preData", res);
        upLoadFile(res).then((result) => console.log(result));
      });
    }
  };

  useEffect(() => {
    console.log("file", file);
  }, [file]);

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
    </div>
  );
};

export default FileUploader;
