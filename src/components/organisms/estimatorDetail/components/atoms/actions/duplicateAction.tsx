import { ButtonAtom } from "@/components/atoms";
import { AssociateCollection } from "@/components/molecules";
import { useCourier } from "@/lib/CourierContext";
import LibraryAddIcon from "@mui/icons-material/LibraryAdd";

export const DuplicateAction = () => {
  const { setCourier } = useCourier();

  const handleAction = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: <AssociateCollection onlyAdd action="duplicate" onCallBack={()=>{}}/>,
    });
  };

  return (
    <ButtonAtom
      startIcon={<LibraryAddIcon style={{ color: "var(--mainBtnColor)" }} />}
      onClick={handleAction}
      adVariant="linkStyle"
      style={{ textDecoration: "none", fontWeight: 400 }}
    >
      Duplicar
    </ButtonAtom>
  );
};
