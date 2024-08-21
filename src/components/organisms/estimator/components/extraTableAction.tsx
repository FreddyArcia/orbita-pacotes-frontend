import { ButtonAtom } from "@/components/atoms";
import { AssociateCollection } from "@/components/molecules";
import { useCourier } from "@/lib/CourierContext";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

export const ExtraActionNode = () => {
  const { setCourier } = useCourier();

  const handleEstimator = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: <AssociateCollection onlyAdd={true} />,
    });
  };
  return (
    <ButtonAtom
      onClick={() => {
        handleEstimator();
      }}
      startIcon={<AddRoundedIcon />}
    >
      Nova coleção
    </ButtonAtom>
  );
};
