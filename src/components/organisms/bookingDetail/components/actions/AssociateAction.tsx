import { ButtonAtom } from "@/components/atoms";
import { useActionMenuTable } from "@/components/organisms/bookings/hook/useActionMenuTable";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";

export const AssociateAction = ({
  onCallBack,
  booking_uuid,
}: {
  onCallBack: () => void;
  booking_uuid: string;
}) => {
    
  const { handleAddToCollection } = useActionMenuTable({
    booking_uuid,
    onCallBack: onCallBack,
  });

  return (
    <ButtonAtom
      onClick={() => handleAddToCollection(booking_uuid)}
      adVariant="linkStyle"
      startIcon={<FolderRoundedIcon style={{ color: "var(--mainBtnColor)" }} />}
      style={{ textDecoration: "none", fontWeight: 400 }}
    >
      Associar a coleção
    </ButtonAtom>
  );
};
