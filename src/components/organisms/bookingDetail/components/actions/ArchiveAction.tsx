import { GetBookingsState } from "@/api/packages/bookings/type";
import { ButtonAtom, ColumnAtom } from "@/components/atoms";
import { useActionMenuTable } from "@/components/organisms/bookings/hook/useActionMenuTable";
import ArchiveRoundedIcon from "@mui/icons-material/ArchiveRounded";
import UnarchiveRoundedIcon from "@mui/icons-material/UnarchiveRounded";
export const ArchiveAction = ({
  onCallBack,
  booking_uuid,
  state,
}: {
  onCallBack: () => void;
  booking_uuid: string;
  state: GetBookingsState;
}) => {
  const { handleArchive } = useActionMenuTable({
    booking_uuid,
    onCallBack: onCallBack,
  });
  return (
    <ColumnAtom
      style={{
        flex: "none",
        width: "auto",
      }}
    >
      <ButtonAtom
        onClick={() => handleArchive(state)}
        adVariant="linkStyle"
        startIcon={
          state !== "arquived" ? (
            <ArchiveRoundedIcon style={{ color: "var(--mainBtnColor)" }} />
          ) : (
            <UnarchiveRoundedIcon style={{ color: "var(--mainBtnColor)" }} />
          )
        }
        style={{ textDecoration: "none", fontWeight: 400 }}
      >
        {state !== "arquived" ? "Arquivar" : "Desarquivar"}
      </ButtonAtom>
    </ColumnAtom>
  );
};
