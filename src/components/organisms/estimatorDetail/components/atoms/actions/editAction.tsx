import { ButtonAtom } from "@/components/atoms";
import { AssociateCollection } from "@/components/molecules";
import { useCourier } from "@/lib/CourierContext";
import CreateIcon from "@mui/icons-material/Create";

export const EditAction = () => {
  const { setCourier } = useCourier();

  const handleAction = () => {
    setCourier({
      isOpen: true,
      type: "dialog",
      contentNode: <AssociateCollection onlyAdd action="edit" onCallBack={()=>{}}/>,
    });
  };

  return (
    <ButtonAtom
      startIcon={<CreateIcon style={{ color: "var(--mainBtnColor)" }} />}
      onClick={handleAction}
      adVariant="linkStyle"
      style={{ textDecoration: "none", fontWeight: 400 }}
    >
      Editar
    </ButtonAtom>
  );
};
