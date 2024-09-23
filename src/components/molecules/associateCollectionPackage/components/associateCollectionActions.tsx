import { ButtonAtom, GridAtom } from "@/components/atoms";
import useWindowSize from "@/hooks/useWindowSize";
import { ListCollectionsData } from "@/api/packages/collections/type";
import { CloseDialogType } from "../type";
import { CircularProgress } from "@mui/material";

export const AssociateCollectionActions = ({
  loading,
  itemSelected,
  setAddNewColection,
  handleCloseDialog,
}: {
  loading: boolean;
  itemSelected: ListCollectionsData | null;
  setAddNewColection: React.Dispatch<React.SetStateAction<boolean>>;
  handleCloseDialog: (action: CloseDialogType) => void;
}) => {
  const { width } = useWindowSize();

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
            disabled={!itemSelected || loading}
            style={{ flex: "initial", minWidth: 100 }}
            onClick={() => {
              handleCloseDialog("save");
            }}
          >
            {loading ? <CircularProgress size={24} /> : "Guardar"}
          </ButtonAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
