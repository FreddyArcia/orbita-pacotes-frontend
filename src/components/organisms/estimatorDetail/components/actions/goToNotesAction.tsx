import { ButtonAtom } from "@/components/atoms";
import InsertDriveFileRoundedIcon from "@mui/icons-material/InsertDriveFileRounded";

export const GoToNotesAction = ({ onCallBack }: { onCallBack: () => void }) => {
  return (
    <ButtonAtom
      startIcon={
        <InsertDriveFileRoundedIcon style={{ color: "var(--mainBtnColor)" }} />
      }
      onClick={onCallBack}
      adVariant="linkStyle"
      style={{ textDecoration: "none", fontWeight: 400 }}
    >
      Notas e Ficheiros
    </ButtonAtom>
  );
};
