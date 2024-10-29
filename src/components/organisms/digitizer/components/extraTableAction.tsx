import { ButtonAtom } from "@/components/atoms";
import { AssociateCollection } from "@/components/molecules";
import { CloseDialogType } from "@/components/molecules/associateCollectionPackage/type";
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
      Adicionar documento
    </ButtonAtom>
  );
};
