import { ButtonAtom, GridAtom, RowAtom, TextAtom } from "@/components/atoms";
import { formatFileSize } from "@/lib/fileFieldUtils";
import ClearIcon from "@mui/icons-material/Clear";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";

export const FilesToUpload = ({
  files,
  handleRemoveFile,
}: {
  files: File[];
  handleRemoveFile: (fileToRemove: File) => void;
}) => {
  return (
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
  );
};
