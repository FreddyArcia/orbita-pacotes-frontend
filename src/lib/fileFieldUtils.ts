import { get_collection_file } from "@/api/packages/collections";
import { GetCollectionFileResponse } from "@/api/packages/collections/type";
import { fetchAndDownloadFile } from "@/utils";

// Convierte un archivo según el formato solicitado
export const convertFile = async (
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

export const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
  event.preventDefault();
};

export const handleFileChange = (
  event: React.ChangeEvent<HTMLInputElement>,
  setFiles: (value: React.SetStateAction<File[]>) => void
) => {
  if (event.target.files && event.target.files.length > 0) {
    const selectedFiles = Array.from(event.target.files);
    setFiles((prevFiles) => [...prevFiles, ...selectedFiles]);
  }
};

export const handleDrop = (
  event: React.DragEvent<HTMLDivElement>,
  setFiles: (value: React.SetStateAction<File[]>) => void
) => {
  event.preventDefault();
  const droppedFiles = Array.from(event.dataTransfer.files);
  setFiles((prevFiles) => [
    ...prevFiles,
    ...droppedFiles.map((file) => {
      return new File([file], file.name, { type: file.type });
    }),
  ]);
};

export const formatFileSize = (size: number): string => {
  if (size < 1024) return `${size} bytes`;
  const i = Math.floor(Math.log(size) / Math.log(1024));
  const sizes = ["bytes", "KB", "MB", "GB", "TB"];
  return `${(size / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
};

export const handleDownload = async (calData: {
  uuid: string;
  bucket: string;
  name: string;
  collection_uuid: string;
}) => {
  const preData = {
    collection_uuid: calData.collection_uuid,
    object_id: calData.uuid,
    bucket_name: calData.bucket,
  };
  await get_collection_file({ data: preData }).then((response) => {
    const repData = response.data as GetCollectionFileResponse;
    fetchAndDownloadFile(repData.signed_url, calData.name.split('/')[3])
  });
};
