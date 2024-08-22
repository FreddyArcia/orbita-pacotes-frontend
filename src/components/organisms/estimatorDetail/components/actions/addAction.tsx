import { ButtonAtom, GridAtom, TitleAtom } from "@/components/atoms";
import RowAtom from "@/components/atoms/row";
import TextAtom from "@/components/atoms/text";
import { useCourier } from "@/lib/CourierContext";
import StarRoundedIcon from "@mui/icons-material/StarRounded";

export const AddAction = ({
  onCallBack,
}: {
  onCallBack: (action: "add-client-list") => void;
}) => {
  const { courier, setCourier } = useCourier();
  const handleCloseDialog = (action: string) => {
    if (action === "add") {
      setTimeout(() => {
        setCourier({
          ...courier,
          isOpen: true,
          duration: 4000,
          type: "snackbar",
          severity: "success",
          message: "Pacote(s) transferido(s) com sucesso.",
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
            <TitleAtom type="h2">Adicionar à seleção de clientes?</TitleAtom>
            <TextAtom>
              Esta ação enviará os pacotes selecionados para a lista de seleção
              do cliente no topo.
            </TextAtom>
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
              onClick={() => {
                onCallBack("add-client-list");
                handleCloseDialog("add");
              }}
            >
              Adicionar
            </ButtonAtom>
          </RowAtom>
        </GridAtom>
      ),
    });
  };

  return (
    <ButtonAtom
      startIcon={<StarRoundedIcon style={{ color: "var(--mainBtnColor)" }} />}
      onClick={handleAction}
      adVariant="linkStyle"
      style={{ textDecoration: "none", fontWeight: 400 }}
    >
      Destacar pacote(s) como seleção do cliente
    </ButtonAtom>
  );
};
