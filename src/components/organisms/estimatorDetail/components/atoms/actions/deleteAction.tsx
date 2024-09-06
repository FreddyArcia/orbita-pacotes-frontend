import { ButtonAtom, GridAtom, TitleAtom } from "@/components/atoms";
import RowAtom from "@/components/atoms/row";
import TextAtom from "@/components/atoms/text";
import { useCourier } from "@/lib/CourierContext";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { BarActionsType } from "../../molecules/barActions";
import { delete_collection } from "@/api/packages/collections";

export const DeleteAction = ({
  uuid,
  onCallBack,
  action,
}: {
  uuid?: string;
  onCallBack: (action: BarActionsType) => void;
  action: BarActionsType;
}) => {
  const { courier, setCourier } = useCourier();
  const handleCloseDialog = (action: BarActionsType) => {
    if (action === "delete-item-collection") {
      setTimeout(() => {
        setCourier({
          ...courier,
          isOpen: true,
          duration: 4000,
          type: "snackbar",
          severity: "success",
          message: "Coleção eliminada com sucesso.",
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
            <TitleAtom type="h2">
              {action !== "delete-client-list"
                ? "Eliminar coleção?"
                : "Retirar destaque?"}
            </TitleAtom>
            {action !== "delete-client-list" && (
              <TextAtom>
                Todas as informações serão apagadas. Esta ação será permanente.
              </TextAtom>
            )}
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
                if (action === "delete-collection" && uuid) {
                  delete_collection({ collection_uuid: uuid }).then(
                    (response) => {
                      if (response) {
                        onCallBack(action);
                        handleCloseDialog(action);
                      }
                    }
                  );
                } else {
                  onCallBack(action);
                  handleCloseDialog(action);
                }
              }}
            >
              {action !== "delete-client-list" ? "Eliminar" : "Retirar"}
            </ButtonAtom>
          </RowAtom>
        </GridAtom>
      ),
    });
  };

  return (
    <ButtonAtom
      startIcon={
        action !== "delete-client-list" ? (
          <DeleteOutlinedIcon style={{ color: "var(--mainBtnColor)" }} />
        ) : (
          <StarRoundedIcon style={{ color: "var(--mainBtnColor)" }} />
        )
      }
      onClick={handleAction}
      adVariant="linkStyle"
      style={{ textDecoration: "none", fontWeight: 400 }}
    >
      {action !== "delete-client-list" ? "Eliminar" : "Retirar destaque "}
    </ButtonAtom>
  );
};
