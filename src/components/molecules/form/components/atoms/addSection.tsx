import { ButtonAtom } from "@/components/atoms";
import { BtnAditionalsVariant } from "@/components/atoms/button/type";
import { Add } from "@mui/icons-material";

export const AddSection = ({
  subTitle,
  onClick,
  adVariant,
}: {
  subTitle?: string;
  onClick: () => void;
  adVariant?: BtnAditionalsVariant;
}) => {
  return (
    <ButtonAtom
      adVariant={adVariant ?? "linkStyle"}
      startIcon={<Add style={{ color: "var(--mainBtnColor)" }} />}
      size="small"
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
