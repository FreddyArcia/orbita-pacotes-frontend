import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { ButtonAtom, GridAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";
import { EstimatorContent } from "./EstimatorContent";

export const ActionsModule = ({
  step,
  onCallBack,
}: {
  step: number;
  onCallBack: (step: number) => void;
}) => {
  const { setCourier } = useCourier();

  const handleEstimator = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: <EstimatorContent />,
    });
  };

  return (
    <GridAtom gap={1}>
      {step === 1 && (
        <ButtonAtom style={{ width: "100%" }} onClick={() => onCallBack(step)}>
          Reservar
        </ButtonAtom>
      )}
      {step === 2 && (
        <ButtonAtom style={{ width: "100%" }} onClick={() => onCallBack(step)}>
          Continuar Reserva
        </ButtonAtom>
      )}
      <ButtonAtom
        style={{ width: "100%" }}
        onClick={handleEstimator}
        variant="outlined"
        startIcon={<ArrowBackIosNewRoundedIcon />}
      >
        Orçamentador
      </ButtonAtom>
    </GridAtom>
  );
};
