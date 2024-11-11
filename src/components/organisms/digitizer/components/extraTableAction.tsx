import { ButtonAtom, GridAtom } from "@/components/atoms";
import { CloseDialogType } from "@/components/molecules/associateCollectionPackage/type";
import { useCourier } from "@/lib/CourierContext";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import { FileUploader } from "./fileUploader";

export const ExtraActionNode = ({
  onCallBack,
}: {
  onCallBack: (action: CloseDialogType) => void;
}) => {
  const { setCourier } = useCourier();

  const onAction = (action: CloseDialogType) => {
    if (action === "cancel") {
      setCourier({ isOpen: false, type: "dialog", contentNode: undefined });
    } else if (action === "save") {
      setCourier({ isOpen: false, type: "dialog", contentNode: undefined });
    }
    onCallBack(action);
  };

  const handleEstimator = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <GridAtom gap={4} style={{ width: "100%" }}>
          <FileUploader onCallBack={onAction} />
        </GridAtom>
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
