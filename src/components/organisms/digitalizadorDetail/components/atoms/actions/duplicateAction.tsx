import { GetCollectionsData } from "@/api/packages/collections/type";
import { ButtonAtom } from "@/components/atoms";
import { AssociateCollection } from "@/components/molecules";
import { useCourier } from "@/lib/CourierContext";
import LibraryAddIcon from "@mui/icons-material/LibraryAdd";

export const DuplicateAction = ({
  data,
  onCallBack,
  color,
}: {
  data: Partial<GetCollectionsData>;
  onCallBack: () => void;
  color?: string;
}) => {
  const { setCourier } = useCourier();

  const handleAction = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: (
        <AssociateCollection
          data={data}
          onlyAdd
          action="duplicate"
          onCallBack={() => {
            onCallBack();
          }}
        />
      ),
    });
  };

  return (
    <ButtonAtom
      startIcon={
        <LibraryAddIcon style={{ color: color ?? "var(--mainBtnColor)" }} />
      }
      onClick={handleAction}
      adVariant="linkStyle"
      style={{
        textDecoration: "none",
        fontWeight: 400,
        color: color,
        width: "100%",
        justifyContent: "flex-start",
        padding: "8px 16px",
      }}
    >
      Duplicar
    </ButtonAtom>
  );
};
