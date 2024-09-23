import { ButtonAtom, GridAtom } from "@/components/atoms";
import { CloseDialogType, TableDataProps } from "..";
import useWindowSize from "@/hooks/useWindowSize";
import { CircularProgress } from "@mui/material";

export const Actions = ({
  loading,
  setLoading,
  itemSelected,
  handleCloseDialog,
}: {
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  itemSelected: TableDataProps | null;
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
        <GridAtom style={{ flex: 1 }} />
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
              setLoading(true);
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
