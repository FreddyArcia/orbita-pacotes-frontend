import { deactivate_collection } from "@/api/packages/collections";
import { ButtonAtom, GridAtom, TitleAtom } from "@/components/atoms";
import RowAtom from "@/components/atoms/row";
import TextAtom from "@/components/atoms/text";
import { useCourier } from "@/lib/CourierContext";
import DoNotDisturbAltOutlinedIcon from "@mui/icons-material/DoNotDisturbAltOutlined";

export const DeactivateAction = ({
  uuid,
  onCallBack,
}: {
  uuid?: string;
  onCallBack: () => void;
}) => {
  const { courier, setCourier } = useCourier();
  const handleCloseDialog = (action: string) => {
    if (action === "delete") {
      setTimeout(() => {
        setCourier({
          ...courier,
          isOpen: true,
          duration: 4000,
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
        <GridAtom gap={4} style={{ width: "100%" }}>
          <GridAtom gap={1}>
            <TitleAtom type="h2">Inativar coleção?</TitleAtom>
            <TextAtom>...</TextAtom>
          </GridAtom>
          <RowAtom justifyContent="space-between" gap={2}>
            <ButtonAtom
              variant="outlined"
              className="linkStyle"
              style={{ flex: "initial", minWidth: 100 }}
              onClick={() => {
                handleCloseDialog("cancel");
              }}
            >
              Cancelar
            </ButtonAtom>
            <ButtonAtom
              style={{ flex: "initial", minWidth: 100 }}
              size="small"
              color="warning"
              onClick={() => {
                if (uuid) {
                  deactivate_collection({
                    collection_uuid: uuid,
                    activate: false,
                  }).then((response) => {
                    if (response) {
                      onCallBack();
                      handleCloseDialog("delete");
                    }
                  });
                }
              }}
            >
              Inativar
            </ButtonAtom>
          </RowAtom>
        </GridAtom>
      ),
    });
  };

  return (
    <ButtonAtom
      startIcon={
        <DoNotDisturbAltOutlinedIcon style={{ color: "var(--mainBtnColor)" }} />
      }
      onClick={handleAction}
      adVariant="linkStyle"
      style={{ textDecoration: "none", fontWeight: 400 }}
    >
      Inativar coleção
    </ButtonAtom>
  );
};
