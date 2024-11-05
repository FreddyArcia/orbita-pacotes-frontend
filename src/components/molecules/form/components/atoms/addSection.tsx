import { ButtonAtom } from "@/components/atoms";
import { Add } from "@mui/icons-material";

export const AddSection = ({
  subTitle,
  onClick,
}: {
  subTitle: string;
  onClick: () => void;
}) => {
  return (
    <ButtonAtom
      adVariant="linkStyle"
      startIcon={<Add style={{ color: "var(--mainBtnColor)" }} />}
      onClick={onClick}
      style={{
        textDecoration: "none",
        color: "var(--mainBtnColor)",
      }}
    >
      Adicionar {subTitle}
    </ButtonAtom>
  );
};
