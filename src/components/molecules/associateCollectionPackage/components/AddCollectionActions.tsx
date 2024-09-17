import { ButtonAtom, GridAtom } from "@/components/atoms";
import useWindowSize from "@/hooks/useWindowSize";
import { FormDataProps } from "./AddCollectionForm";
import { CollectionActionType } from "../type";

export const AddCollectionActions = ({
  action,
  formData,
  onCallBack,
}: {
  action?: CollectionActionType;
  formData: FormDataProps | null;
  onCallBack: (data: string) => void;
}) => {
  const { width } = useWindowSize();
  const handleValidateFields = (formData: FormDataProps | null) => {
    if (
      !formData ||
      !formData.name ||
      !formData.last_name ||
      !formData.email ||
      !formData.phone ||
      !formData.reference_code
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
          width: width >= 768 ? "calc(100% + 80px)" : "calc(100% + 48px)",
          left: width >= 768 ? -40 : -24,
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
            {action === "create" ? "Criar coleção" : "Guardar"}
          </ButtonAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
