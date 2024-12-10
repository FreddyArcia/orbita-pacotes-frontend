import AddIcon from "@mui/icons-material/Add";
import ArrowBackIosRoundedIcon from "@mui/icons-material/ArrowBackIosRounded";
import { ButtonAtom, GridAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";
import { AssociateCollection } from "@/components/molecules";
import { CircularProgress } from "@mui/material";

export const ActionsModule = ({
  step,
  onCallBack,
  request_uuid,
  onEstimatorCallBack,
  loading,
}: {
  step: number | boolean;
  onCallBack: (step: number) => void;
  onEstimatorCallBack?: () => void;
  request_uuid?: string;
  loading?: boolean;
}) => {
  const { setCourier } = useCourier();

  const handleEstimator = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateCollection
          action="associate"
          requestId={request_uuid}
          onCallBack={() => {}}
        />
      ),
    });
  };

  return (
    <GridAtom style={{ flex: 1 }} gap={1}>
      {(step === 1 || step === 4) && (
        <ButtonAtom
          disabled={loading}
          style={{ width: "100%" }}
          onClick={() => onCallBack(step)}
        >
          {loading ? <CircularProgress size={24} /> : "Reservar"}
        </ButtonAtom>
      )}
      {step === 2 && (
        <ButtonAtom
          disabled={loading}
          style={{ width: "100%" }}
          onClick={() => onCallBack(step)}
        >
          {loading ? <CircularProgress size={24} /> : "Continuar Reserva"}
        </ButtonAtom>
      )}
      {(step === 2 || step === 4) && (
        <ButtonAtom
          style={{ width: "100%" }}
          disabled={loading}
          onClick={() => {
            if (step === 4 && onEstimatorCallBack) {
              onEstimatorCallBack();
            } else {
              handleEstimator();
            }
          }}
          variant="outlined"
          startIcon={step === 4 ? <ArrowBackIosRoundedIcon /> : <AddIcon />}
        >
          Orçamentador
        </ButtonAtom>
      )}
    </GridAtom>
  );
};
