import { ButtonAtom, IconAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";
import { PaymentDialog } from "../PaymentDialog";

export const CustomerPayment = ({
  onCallBack,
  booking_uuid,
  color,
}: {
  onCallBack: (action: string, booking_uuid: string) => void;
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
          variant="customer"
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
          icon="customer-payment"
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
      Pagamento cliente: Parcial
    </ButtonAtom>
  );
};
