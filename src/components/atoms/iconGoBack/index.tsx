import { navigateTo } from "@/utils";
import { ButtonAtom } from "..";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";

export const IconGoBack = ({ url }: { url: string }) => {
  return (
    <ButtonAtom
      style={{ padding: 0, border: "none", minWidth: 0, color: "#171F23" }}
      variant="outlined"
      className="linkStyle"
      onClick={() => navigateTo(url)}
    >
      <ArrowBackRoundedIcon />
    </ButtonAtom>
  );
};
