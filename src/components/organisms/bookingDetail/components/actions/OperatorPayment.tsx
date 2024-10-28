import { ButtonAtom, IconAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";
import { PaymentDialog } from "../PaymentDialog";

export const OperatorPayment = ({
  onCallBack,
  booking_uuid,
  color,
}: {
  onCallBack: () => void;
  booking_uuid: string;
  color?: string;
}) => {
  const { setCourier } = useCourier();

  const handleAction = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: (
        <PaymentDialog
          variant="operator"
          onCallBack={onCallBack}
          booking_uuid={booking_uuid}
        />
      ),
    });
  };
  return (
    <ButtonAtom
      onClick={handleAction}
      adVariant="linkStyle"
      startIcon={
        <IconAtom
          icon="operator-payment"
          color={color ?? "var(--mainBtnColor)"}
        />
      }
      style={{
        textDecoration: "none",
        fontWeight: 400,
        color: color ?? "var(--mainBtnColor)",
        width: "100%",
        justifyContent: "flex-start",
        padding: "8px 16px",
      }}
    >
      Pagamento operadora: Não pago
    </ButtonAtom>
  );
};
