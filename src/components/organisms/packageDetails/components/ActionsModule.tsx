import AddIcon from "@mui/icons-material/Add";
import { ButtonAtom, GridAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";
import { AssociateCollection } from "@/components/molecules";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import PdfGenerator from "@/components/organisms/pdfGenerator";

export const ActionsModule = ({
  onCallBack,
}: {
  onCallBack: (action: string) => void;
}) => {
  const [packData] = useAtom(packDataStore);
  const { setCourier } = useCourier();

  const handleEstimator = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: <AssociateCollection />,
    });
  };

  return (
    <GridAtom direction="row" justifyContent="space-between" gap={1}>
      <GridAtom direction="row" gap={1} style={{ width: "initial" }}>
        <PdfGenerator data={packData} />
        <ButtonAtom
          style={{}}
          onClick={handleEstimator}
          variant="outlined"
          startIcon={<AddIcon />}
        >
          Orçamentador
        </ButtonAtom>
      </GridAtom>
      <ButtonAtom style={{}} onClick={() => onCallBack("continue")}>
        Continuar Reserva
      </ButtonAtom>
    </GridAtom>
  );
};
