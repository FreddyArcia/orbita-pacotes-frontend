import { ButtonAtom } from "@/components/atoms";
import { BtnAditionalsVariant } from "@/components/atoms/button/type";
import ClearRoundedIcon from "@mui/icons-material/ClearRounded";

export const DeleteSection = ({
  onClick,
  subTitle,
  adVariant,
}: {
  onClick: () => void;
  subTitle?: string;
  adVariant?: BtnAditionalsVariant;
}) => {
  return (
    <ButtonAtom
      adVariant={adVariant ?? "linkStyle"}
      startIcon={<ClearRoundedIcon style={{ color: "#A0A1A5" }} />}
      size="small"
      onClick={onClick}
      style={{
        textDecoration: "none",
        color: "#A0A1A5",
      }}
    >
      Eliminar {subTitle}
    </ButtonAtom>
  );
};
