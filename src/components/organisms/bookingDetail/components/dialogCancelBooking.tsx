import { ButtonAtom, GridAtom, TitleAtom } from "@/components/atoms";
import useWindowSize from "@/hooks/useWindowSize";
import { useCourier } from "@/lib/CourierContext";

export const DialogCancelBooking = ({
  setActualState,
  setLoading,
}: {
  setActualState: React.Dispatch<React.SetStateAction<string>>;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>
}) => {
  const { width } = useWindowSize();
  const { courier, setCourier } = useCourier();
  const handleCloseDialog = (action: string) => {
    action === "save" && setActualState("canceled");
    setTimeout(() => {
      setCourier({
        ...courier,
        isOpen: true,
        duration: 3000,
        type: "snackbar",
        severity: action === "cancel" ? "info" : "success",
        message:
          action === "canceled"
            ? "A reserva não foi cancelada!"
            : "A reserva foi anulada!",
      });
    }, 100);
    setCourier({
      ...courier,
      isOpen: false,
      type: "dialog",
    });
    setLoading(false)
  };
  return (
    <GridAtom gap={width >= 768 ? 4 : 3} style={{ width: "100%" }}>
      <GridAtom gap={2}>
        <GridAtom gap={1}>
          <TitleAtom type="h1" style={{ margin: 0 }}>
            Deseja cancelar esta reserva?
          </TitleAtom>
          <TitleAtom
            type="h2"
            style={{ marginBottom: 0, marginTop: 8, fontWeight: 400 }}
          >
            O cancelamento desta reserva tem uma taxa associada de 1000.00€
          </TitleAtom>
          <TitleAtom type="span" style={{ margin: 0 }}>
            Esta ação será permanente.
          </TitleAtom>
        </GridAtom>
      </GridAtom>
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
          justifyContent="flex-end"
          gap={width >= 768 ? 4 : 2}
          style={{ flexFlow: "wrap" }}
        >
          <ButtonAtom
            className="linkStyle"
            style={{ flex: "initial", minWidth: 70 }}
            onClick={() => {
              handleCloseDialog("cancel");
            }}
          >
            Cancelar
          </ButtonAtom>
          <ButtonAtom
            color="warning"
            style={{ flex: "initial", minWidth: 100 }}
            onClick={() => {
              handleCloseDialog("save");
            }}
          >
            Cancelar Reserva
          </ButtonAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
