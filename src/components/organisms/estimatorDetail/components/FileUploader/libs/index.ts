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
  const draggedFiles = Array.from(event.dataTransfer.files);
  setFiles((prevFiles) => [...prevFiles, ...draggedFiles]);
};

export const formatFileSize = (size: number): string => {
  if (size < 1024) return `${size} bytes`;
  const i = Math.floor(Math.log(size) / Math.log(1024));
  const sizes = ["bytes", "KB", "MB", "GB", "TB"];
  return `${(size / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
};
