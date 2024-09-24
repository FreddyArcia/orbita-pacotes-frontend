import { ButtonAtom } from "@/components/atoms";
import { useActionMenuTable } from "@/components/organisms/bookings/hook/useActionMenuTable";
import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';

export const MoveAction = ({
  onCallBack,
  booking_uuid,
  collection_uuid,
}: {
  onCallBack: () => void;
  booking_uuid: string;
  collection_uuid: string;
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
        <SwapHorizRoundedIcon style={{ color: "var(--mainBtnColor)" }} />
      }
      style={{ textDecoration: "none", fontWeight: 400 }}
    >
      Mover de coleção
    </ButtonAtom>
  );
};
