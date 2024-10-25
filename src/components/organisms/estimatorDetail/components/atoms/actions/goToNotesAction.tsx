import { BudgetStatus } from "@/api/packages/collections/type";
import { ButtonAtom } from "@/components/atoms";
import InsertDriveFileRoundedIcon from "@mui/icons-material/InsertDriveFileRounded";

export const GoToNotesAction = ({
  onCallBack,
  currentState,
}: {
  onCallBack: () => void;
  currentState: BudgetStatus;
}) => {
  return (
    <ButtonAtom
      disabled={currentState === "inactive"}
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
