import { ButtonAtom, GridAtom, TitleAtom } from "@/components/atoms";
import RowAtom from "@/components/atoms/row";
import TextAtom from "@/components/atoms/text";
import { useCourier } from "@/lib/CourierContext";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";

export const DeleteAction = () => {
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
            <TitleAtom type="h2">Eliminar coleção?</TitleAtom>
            <TextAtom>Todas as informações serão apagadas. Esta ação será permanente.</TextAtom>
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
                handleCloseDialog("delete");
              }}
            >
              Eliminar
            </ButtonAtom>
          </RowAtom>
        </GridAtom>
      ),
    });
  };

  return (
    <ButtonAtom
      startIcon={
        <DeleteOutlinedIcon style={{ color: "var(--mainBtnColor)" }} />
      }
      onClick={handleAction}
      adVariant="linkStyle"
      style={{ textDecoration: "none", fontWeight: 400 }}
    >
      Eliminar
    </ButtonAtom>
  );
};
