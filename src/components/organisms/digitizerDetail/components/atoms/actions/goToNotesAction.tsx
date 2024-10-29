import { BudgetStatus } from "@/api/packages/collections/type";
import { ButtonAtom } from "@/components/atoms";
import InsertDriveFileRoundedIcon from "@mui/icons-material/InsertDriveFileRounded";

export const GoToNotesAction = ({
  onCallBack,
  currentState,
  color,
}: {
  onCallBack: () => void;
  currentState: BudgetStatus;
  color?: string;
}) => {
  return (
    <ButtonAtom
      disabled={currentState === "inactive"}
      startIcon={
        <InsertDriveFileRoundedIcon
          style={{ color: color ?? "var(--mainBtnColor)" }}
        />
      }
      onClick={onCallBack}
      adVariant="linkStyle"
      style={{
        textDecoration: "none",
        fontWeight: 400,
        color: color,
        width: "100%",
        justifyContent: "flex-start",
        padding: "8px 16px",
      }}
    >
      Notas e Ficheiros
    </ButtonAtom>
  );
};
