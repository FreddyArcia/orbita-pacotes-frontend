import { GetBookingsState } from "@/api/packages/bookings/type";
import { ButtonAtom } from "@/components/atoms";
import { useActionMenuTable } from "@/components/organisms/bookings/hook/useActionMenuTable";
import ArchiveRoundedIcon from "@mui/icons-material/ArchiveRounded";
import UnarchiveRoundedIcon from "@mui/icons-material/UnarchiveRounded";
export const ArchiveAction = ({
  onCallBack,
  booking_uuid,
  state,
  color,
}: {
  onCallBack: () => void;
  booking_uuid: string;
  state: GetBookingsState;
  color?: string;
}) => {
  const { handleArchive } = useActionMenuTable({
    booking_uuid,
    onCallBack: onCallBack,
  });
  return (
    <ButtonAtom
      onClick={() => handleArchive(state)}
      adVariant="linkStyle"
      startIcon={
        state !== "arquived" ? (
          <ArchiveRoundedIcon
            style={{ color: color ?? "var(--mainBtnColor)" }}
          />
        ) : (
          <UnarchiveRoundedIcon
            style={{ color: color ?? "var(--mainBtnColor)" }}
          />
        )
      }
      style={{
        textDecoration: "none",
        fontWeight: 400,
        color: color,
        width: "100%",
        justifyContent: "flex-start",
        padding: '8px 16px',
      }}
    >
      {state !== "arquived" ? "Arquivar" : "Desarquivar"}
    </ButtonAtom>
  );
};
