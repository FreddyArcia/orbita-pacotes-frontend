import { ButtonAtom, IconAtom } from "@/components/atoms";
import { useActionMenuTable } from "@/components/organisms/bookings/hook/useActionMenuTable";

export const CustomerPayment = ({
  onCallBack,
  booking_uuid,
  color,
}: {
  onCallBack: () => void;
  booking_uuid: string;
  color?: string;
}) => {
  const {} = useActionMenuTable({
    booking_uuid,
    onCallBack: onCallBack,
  });
  return (
    <ButtonAtom
      onClick={onCallBack}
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
        padding: '8px 16px',
      }}
    >
      Pagamento cliente: Parcial
    </ButtonAtom>
  );
};
