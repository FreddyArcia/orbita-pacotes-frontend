import { ButtonAtom } from "@/components/atoms";
import { useCourier } from "@/lib/CourierContext";
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';

export const SendAction = () => {
  const { setCourier } = useCourier();

  const handleAction = () => {
    setCourier({
      isOpen: true,
      type: 'snackbar',
      title: 'Mensaje enviado',
      message: 'Mensaje enviado al cliente',
      severity: 'success',
      duration: 5000
    });
  };

  return (
    <ButtonAtom
      startIcon={<EmailRoundedIcon style={{ color: "var(--mainBtnColor)" }} />}
      onClick={handleAction}
      adVariant="linkStyle"
      style={{ textDecoration: "none", fontWeight: 400 }}
    >
      Enviar para cliente
    </ButtonAtom>
  );
};
