import { ButtonAtom } from "@/components/atoms";
import { navigateTo } from "@/utils";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";

export  const HandleGoBack = () => {
    return (
      <ButtonAtom
        style={{ padding: 0, border: "none", minWidth: 0, color: "#171F23" }}
        variant="outlined"
        className="linkStyle"
        onClick={() => navigateTo("/custom-package")}
      >
        <ArrowBackRoundedIcon />
      </ButtonAtom>
    );
  };