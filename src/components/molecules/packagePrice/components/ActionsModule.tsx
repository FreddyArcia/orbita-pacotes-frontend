import AddIcon from "@mui/icons-material/Add";
import { ButtonAtom, GridAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";
import { AssociateCollection } from "@/components/molecules";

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
      contentNode: <AssociateCollection onCallBack={()=>{}} />,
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
        startIcon={<AddIcon />}
      >
        Orçamentador
      </ButtonAtom>
    </GridAtom>
  );
};
