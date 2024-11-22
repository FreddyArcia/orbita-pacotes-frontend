import AddIcon from "@mui/icons-material/Add";
import ArrowBackIosRoundedIcon from "@mui/icons-material/ArrowBackIosRounded";
import { ButtonAtom, GridAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";
import { AssociateCollection } from "@/components/molecules";

export const ActionsModule = ({
  step,
  onCallBack,
  request_uuid,
  onEstimatorCallBack,
}: {
  step: number | boolean;
  onCallBack: (step: number) => void;
  onEstimatorCallBack?: () => void;
  request_uuid?: string;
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
    <GridAtom style={{flex: 1}} gap={1}>
      {(step === 1 || step === 4) && (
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
    </GridAtom>
  );
};
