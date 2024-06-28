import { ButtonAtom } from "@/components/atoms";
import { navigateTo } from "@/utils";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

export const ExtraActionNode = () => {
  return (
    <ButtonAtom
      onClick={() => {
        navigateTo("/");
      }}
      startIcon={<AddRoundedIcon />}
    >
      Nova reserva
    </ButtonAtom>
  );
};
