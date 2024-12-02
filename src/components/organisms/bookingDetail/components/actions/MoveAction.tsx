import { ButtonAtom } from "@/components/atoms";
import { useActionMenuTable } from "@/components/organisms/bookings/hook/useActionMenuTable";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";

export const MoveAction = ({
  onCallBack,
  booking_uuid,
  collection_uuid,
  color,
}: {
  onCallBack: () => void;
  booking_uuid: string;
  collection_uuid: string;
  color: string;
}) => {
  const { handleMove } = useActionMenuTable({
    booking_uuid,
    onCallBack: onCallBack,
  });

  return (
    <ButtonAtom
      onClick={() => handleMove(booking_uuid, collection_uuid)}
      adVariant="linkStyle"
      startIcon={
        <SwapHorizRoundedIcon style={{ color: color ?? "var(--mainBtnColor)" }} />
      }
      style={{
        textDecoration: "none",
        fontWeight: 400,
        color: color,
        width: "100%",
        justifyContent: "flex-start",
        padding: "8px 16px",
      }}
    >
      Mover de coleção
    </ButtonAtom>
  );
};
