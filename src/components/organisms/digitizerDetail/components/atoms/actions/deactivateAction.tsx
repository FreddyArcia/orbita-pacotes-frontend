import { deactivate_collection } from "@/api/packages/collections";
import { ButtonAtom } from "@/components/atoms";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import { useCourier } from "@/lib/CourierContext";
import DoNotDisturbAltOutlinedIcon from "@mui/icons-material/DoNotDisturbAltOutlined";

export const DeactivateAction = ({
  uuid,
  onCallBack,
  color,
}: {
  uuid?: string;
  onCallBack: () => void;
  color?: string;
}) => {
  const { courier, setCourier } = useCourier();
  const handleCloseDialog = (action: string) => {
    if (action === "ok") {
      setTimeout(() => {
        setCourier({
          ...courier,
          isOpen: true,
          duration: 7000,
          type: "snackbar",
          severity: "success",
          message: "A coleção foi inactivada.",
        });
      }, 100);
    }
    setCourier({
      ...courier,
      isOpen: false,
      type: "dialog",
      size: "small",
    });
  };

  const handleAction = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: (
        <DialogTemplate
          title="Inativar coleção?"
          description=""
          textBtn="Inativar"
          actionBtnColor="warning"
          onCancelBack={() => handleCloseDialog("cancel")}
          onCallBack={() => {
            if (uuid) {
              deactivate_collection({
                collection_uuid: uuid,
                activate: false,
              }).then((response) => {
                if (response) {
                  onCallBack();
                  handleCloseDialog("ok");
                }
              });
            }
          }}
        />
      ),
    });
  };

  return (
    <ButtonAtom
      startIcon={
        <DoNotDisturbAltOutlinedIcon
          style={{ color: color ?? "var(--mainBtnColor)" }}
        />
      }
      onClick={handleAction}
      adVariant="linkStyle"
      style={{
        textDecoration: "none",
        fontWeight: 400,
        color: color,
        width: "100%",
        justifyContent: "flex-start",
        padding: "8px 16px",
      }}
    >
      Inativar coleção
    </ButtonAtom>
  );
};
