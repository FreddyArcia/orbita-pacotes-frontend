import { ButtonAtom, GridAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";
import { TableDataProps } from "./EstimatorContent";
import useWindowSize from "@/hooks/useWindowSize";

export const EstimatorActions = ({
  itemSelected,
  setAddNewColection,
}: {
  itemSelected: TableDataProps | null;
  setAddNewColection: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { width } = useWindowSize();
  const { courier, setCourier } = useCourier();
  const handleCloseDialog = (action: string) => {
    setTimeout(() => {
      setCourier({
        ...courier,
        isOpen: true,
        duration: 3000,
        type: "snackbar",
        severity: action === "cancel" ? "error" : "success",
        message:
          action === "cancel"
            ? "Dados não actualizados!"
            : "Os dados foram actualizados!",
      });
    }, 100);
    setCourier({
      ...courier,
      isOpen: false,
      type: "dialog",
    });
  };
  return (
    <GridAtom gap={4} style={{ width: "100%" }}>
      <hr
        style={{
          color: "#000",
          width: width >= 768 ? "calc(100% + 80px)" : "calc(100% + 48px)",
          left: width >= 768 ? -40 : -24,
          position: "relative",
        }}
      />
      <GridAtom
        direction="row"
        justifyContent="space-between"
        gap={4}
        style={{ flexFlow: "wrap" }}
      >
        <ButtonAtom
          variant="outlined"
          style={{ flex: "initial", minWidth: 180 }}
          onClick={() => setAddNewColection(true)}
        >
          Criar nova coleção
        </ButtonAtom>
        <GridAtom direction="row" gap={4} style={{ flex: 2, maxWidth: 240 }}>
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
            disabled={!itemSelected}
            style={{ flex: "initial", minWidth: 100 }}
            onClick={() => {
              handleCloseDialog("save");
            }}
          >
            Guardar
          </ButtonAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
