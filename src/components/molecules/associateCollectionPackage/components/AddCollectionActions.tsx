import { ButtonAtom, GridAtom } from "@/components/atoms";
import { FormDataProps } from "./AddCollectionForm";

export const AddCollectionActions = ({
  formData,
  onCallBack,
}: {
  formData: FormDataProps | null;
  onCallBack: (data: string) => void;
}) => {
  const handleValidateFields = (formData: FormDataProps | null) => {
    if (
      !formData ||
      !formData.name ||
      !formData.last_name ||
      !formData.email ||
      !formData.phone ||
      !formData.code
    ) {
      return true;
    }
    return false;
  };

  return (
    <GridAtom gap={4} style={{ width: "100%" }}>
      <hr
        style={{
          color: "#000",
          width: "calc(100% + 80px)",
          left: -40,
          position: "relative",
        }}
      />
      <GridAtom
        direction="row"
        justifyContent="flex-end"
        gap={4}
        style={{ flexFlow: "wrap" }}
      >
        <GridAtom direction="row" gap={4} style={{ flex: 2, maxWidth: 280 }}>
          <ButtonAtom
            variant="outlined"
            className="linkStyle"
            style={{ flex: "initial", minWidth: 100 }}
            onClick={() => onCallBack("cancel")}
          >
            Cancelar
          </ButtonAtom>
          <ButtonAtom
            disabled={handleValidateFields(formData)}
            style={{ flex: "initial", minWidth: 100 }}
            onClick={() => {
              onCallBack("continue");
            }}
          >
            Criar coleção
          </ButtonAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
