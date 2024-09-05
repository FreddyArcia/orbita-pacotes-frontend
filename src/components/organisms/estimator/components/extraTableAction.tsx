import { ButtonAtom } from "@/components/atoms";
import { AssociateCollection, CloseDialogType } from "@/components/molecules";
import { useCourier } from "@/lib/CourierContext";
import AddRoundedIcon from "@mui/icons-material/AddRounded";

export const ExtraActionNode = ({
  onCallBack,
}: {
  onCallBack: (action: CloseDialogType) => void;
}) => {
  const { setCourier } = useCourier();

  const handleEstimator = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateCollection onlyAdd={true} onCallBack={onCallBack} />
      ),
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
