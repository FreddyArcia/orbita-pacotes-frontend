import { ButtonAtom } from "@/components/atoms";
import ClearRoundedIcon from "@mui/icons-material/ClearRounded";

export const DeleteSection = ({ onClick }: { onClick: () => void }) => {
  return (
    <ButtonAtom
      adVariant="linkStyle"
      startIcon={<ClearRoundedIcon style={{ color: "#A0A1A5" }} />}
      onClick={onClick}
      style={{
        textDecoration: "none",
        color: "#A0A1A5",
      }}
    >
      Eliminar secção
    </ButtonAtom>
  );
};
