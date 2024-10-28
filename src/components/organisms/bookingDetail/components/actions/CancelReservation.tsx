import { GetBookingsState } from "@/api/packages/bookings/type";
import { ButtonAtom } from "@/components/atoms";
import { useActionMenuTable } from "@/components/organisms/bookings/hook/useActionMenuTable";
import DoNotDisturbAltOutlinedIcon from "@mui/icons-material/DoNotDisturbAltOutlined";

export const CancelReservation = ({
  onCallBack,
  booking_uuid,
}: {
  onCallBack: () => void;
  booking_uuid: string;
  state: GetBookingsState;
  color?: string;
}) => {
  const { handleCancelBooking } = useActionMenuTable({
    booking_uuid,
    onCallBack: onCallBack,
  });
  return (
    <ButtonAtom
      onClick={handleCancelBooking}
      startIcon={
        <DoNotDisturbAltOutlinedIcon style={{ color: "var(--mainBtnColor)" }} />
      }
      disabled={false}
      adVariant="linkStyle"
      color="warning"
      style={{
        textDecoration: "none",
        fontWeight: 400,
        width: "100%",
        justifyContent: "flex-start",
        padding: '8px 16px',
      }}
    >
      Cancelar reserva
    </ButtonAtom>
  );
};
