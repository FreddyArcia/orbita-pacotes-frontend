import { ButtonAtom } from "@/components/atoms";
import { Data } from "@/components/organisms";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import { useSendAction } from "../../../hooks/useSendAction";

interface SendActionProps {
  dataList: Data[];
  type: "PackgeDetails";
}

export const SendAction = (props: SendActionProps) => {
  const { generateEmlFile } = useSendAction(props);

  const handleAction = async () => {
    try {
      const emlContent = await generateEmlFile();
      const blob = new Blob([emlContent], { type: "message/rfc822" });
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "email.eml";
      link.click();

      URL.revokeObjectURL(url);

      console.log("EML file generated successfully");
    } catch (error) {
      console.error("Error generating EML file:", error);
    }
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
