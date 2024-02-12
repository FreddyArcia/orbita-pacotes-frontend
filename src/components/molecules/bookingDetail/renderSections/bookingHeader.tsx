import { apiDeleteReservation } from "../../../../api/apiQuery";
import { navigateTo } from "../../../../utils";
import { ButtonAtom, DialogAtom, GridAtom, TitleAtom } from "../../../atoms";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { useState, useMemo } from "react";

export const BookingHeaderMolecule = ({
  reserve_uuid,
  price,
  canceled,
  onDownloadPdf,
}: any) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogTitle, setDialogTitle] = useState("");
  const [dialogDescription, setDialogDescription] = useState("");
  const [dialogType, setDialogType] = useState("imfo");
  const ctaLabel1 = useMemo(() => "Cancelar Reserva", []);
  const callBackContinue = useMemo(
    () => () => {
      handleDeleteReservation(reserve_uuid);
    },
    []
  );

  const handleDeleteReservation = (id: string) => {
    apiDeleteReservation(id)
      .then((result: any) => {
        console.info(result);
        if (result.status_code === 200) {
          navigateTo("/bookings");
        } else {
          setDialogType("error");
          setDialogTitle("Ocorreu um erro!");
          setDialogDescription(result?.message?.detail ?? result?.message!);
          setIsDialogOpen(true);
        }
      })
      .catch((error: any) => {
        setDialogType("error");
        console.error(error);
      });
  };

  return (
    <GridAtom gap={2}>
      <GridAtom direction="row" justifyContent="space-between">
        <TitleAtom type="h1">Detalhes de Reserva</TitleAtom>
        <ButtonAtom
          variant="outlined"
          onClick={() => {
            navigateTo("/bookings");
          }}
          startIcon={
            <ArrowBackIosNewRoundedIcon
              style={{ width: 12, top: -1, position: "relative" }}
            />
          }
          className="linkStyle"
          style={{ padding: "0" }}
        >
          Voltar para comparador
        </ButtonAtom>
      </GridAtom>

      <GridAtom direction="row" gap={4}>
        <ButtonAtom
          variant="outlined"
          onClick={onDownloadPdf}
          className="linkStyle"
          style={{ padding: "0" }}
        >
          Download de Detalhes de Reserva
        </ButtonAtom>
        {!canceled && (
          <ButtonAtom
            variant="outlined"
            onClick={() => {
              setDialogTitle("Deseja cancelar esta reserva?");
              setDialogDescription(`O cancelamento desta reserva tem uma taxa associada de ${price} €
              \n
              Esta ação será permanente.`);
              setDialogType("info");
              setIsDialogOpen(true);
            }}
            className="linkStyle"
            style={{ color: "#D82F39", padding: "0" }}
          >
            Cancelar Reserva
          </ButtonAtom>
        )}
      </GridAtom>
      <DialogAtom
        isDialogOpen={isDialogOpen}
        setIsDialogOpen={setIsDialogOpen}
        type={dialogType}
        title={dialogTitle}
        description={dialogDescription}
        callBackGoBack={() => {
          setIsDialogOpen(false);
        }}
        callBackGoTryAgain={() => {
          handleDeleteReservation(reserve_uuid);
        }}
        callBackContinue={callBackContinue}
        ctaLabel1={ctaLabel1}
      />
    </GridAtom>
  );
};
