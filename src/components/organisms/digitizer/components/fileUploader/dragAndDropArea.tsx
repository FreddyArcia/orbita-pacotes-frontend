import { LabelAtom } from "@/components/atoms";
import { handleDrop } from "@/lib/fileFieldUtils";
import { CircularProgress } from "@mui/material";

export const DragAndDropArea = ({
  loading,
  setFiles,
  handleDragOver,
}: {
  loading: boolean;
  setFiles: React.Dispatch<React.SetStateAction<File[]>>;
  handleDragOver: (event: React.DragEvent<HTMLDivElement>) => void;
}) => {
  return (
    <div
      className="onDropBox"
      onDrop={(event) => handleDrop(event, setFiles)}
      onDragOver={handleDragOver}
    >
      {loading ? (
        <CircularProgress />
      ) : (
        <LabelAtom
          htmlFor="upFile"
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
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
          <span
            style={{
              backgroundColor: "transparent",
              position: "absolute",
              textDecoration: "underline",
              width: "100%",
              height: "100%",
              display: "block",
              cursor: "pointer",
              top: 0,
            }}
          />
        </LabelAtom>
      )}
    </div>
  );
};
