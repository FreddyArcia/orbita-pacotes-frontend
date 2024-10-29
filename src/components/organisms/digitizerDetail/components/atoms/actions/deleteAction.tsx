import { ButtonAtom, GridAtom, TitleAtom } from "@/components/atoms";
import RowAtom from "@/components/atoms/row";
import TextAtom from "@/components/atoms/text";
import { useCourier } from "@/lib/CourierContext";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import {
  delete_collection,
  remove_collection_searched_packages,
} from "@/api/packages/collections";
import { BarActionsType } from "../../../type";

export const DeleteAction = ({
  uuid,
  onCallBack,
  action,
  ids,
  color,
}: {
  uuid: string;
  ids?: Array<string>;
  onCallBack: (action: BarActionsType) => void;
  action: BarActionsType;
  color?: string;
}) => {
  const { courier, setCourier } = useCourier();
  const handleCloseDialog = (_action: BarActionsType) => {
    setTimeout(() => {
      setCourier({
        ...courier,
        isOpen: false,
        type: "loading",
      });
    }, 500);
    setCourier({
      ...courier,
      isOpen: false,
      type: "dialog",
      size: "small",
    });
  };

  const handleAction = () => {
    const handleDelete = () => {
      if (action === "delete-collection" && uuid) {
        setCourier({
          ...courier,
          isOpen: true,
          type: "loading",
        });
        delete_collection({ collection_uuid: uuid }).then((response) => {
          if (response) {
            onCallBack(action);
            handleCloseDialog(action);
          }
        });
      } else if (action === "delete-item-collection" && uuid) {
        setCourier({
          ...courier,
          isOpen: true,
          type: "loading",
        });
        remove_collection_searched_packages({
          data: { collection_uuid: uuid, availability_request_uuids: ids! },
        }).then((response) => {
          if (response) {
            onCallBack(action);
            handleCloseDialog(action);
          }
        });
      } else {
        onCallBack(action);
        handleCloseDialog(action);
      }
    };
    setCourier({
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: (
        <GridAtom gap={4} style={{ width: "100%" }}>
          <GridAtom gap={1}>
            <TitleAtom type="h2">
              {action !== "delete-client-list"
                ? action !== "delete-item-collection"
                  ? "Eliminar coleção?"
                  : "Retirar o(s) pacote(s)?"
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
              onClick={handleDelete}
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
          <DeleteOutlinedIcon
            style={{ color: color ?? "var(--mainBtnColor)" }}
          />
        ) : (
          <StarRoundedIcon style={{ color: color ?? "var(--mainBtnColor)" }} />
        )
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
      {action !== "delete-client-list" ? "Eliminar" : "Retirar destaque "}
    </ButtonAtom>
  );
};
