import { ButtonAtom } from "@/components/atoms";
import { useActionMenuTable } from "@/components/organisms/bookings/hook/useActionMenuTable";
import FolderOffRoundedIcon from "@mui/icons-material/FolderOffRounded";

export const DeassociateAction = ({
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
  const { handleRemoveToCollection } = useActionMenuTable({
    booking_uuid,
    onCallBack: onCallBack,
  });

  return (
    <ButtonAtom
      onClick={() => handleRemoveToCollection(booking_uuid, collection_uuid)}
      adVariant="linkStyle"
      startIcon={
        <FolderOffRoundedIcon style={{ color: "var(--mainBtnColor)" }} />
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
      Desassociar de coleção
    </ButtonAtom>
  );
};
