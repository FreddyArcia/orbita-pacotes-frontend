import { ButtonAtom, ColumnAtom, GridAtom, RowAtom } from "@/components/atoms";
import useWindowSize from "@/hooks/useWindowSize";
import { FormDataProps } from "./AddCollectionForm";
import { CollectionActionType } from "../type";
import { check_collection_reference } from "@/api/tools";
import { useEffect, useState } from "react";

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
  const [error, setError] = useState(false);

  const handleRefValidation = async (refcode: string) => {
    return await check_collection_reference(refcode);
  };

  const handleValidateFields = () => {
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

  useEffect(() => {
    if (formData?.reference_code) {
      setError(false);
    }
  }, [formData?.reference_code]);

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
      <RowAtom
        justifyContent="space-between"
        alignItems="center"
        gap={4}
        style={{ flexFlow: "wrap" }}
      >
        {error && (
          <ColumnAtom flex={2} style={{ color: "#d82f39" }}>
            A referência {formData?.reference_code} já está a ser utilizada,
            escolha outra referência.
          </ColumnAtom>
        )}
        <ColumnAtom flex={2} style={{ minWidth: 220 }}>
          <RowAtom justifyContent="flex-end" gap={4}>
            <ButtonAtom
              variant="outlined"
              className="linkStyle"
              style={{ flex: "initial", minWidth: 100 }}
              onClick={() => onCallBack("cancel")}
            >
              Cancelar
            </ButtonAtom>
            <ButtonAtom
              disabled={handleValidateFields()}
              style={{ flex: "initial", minWidth: 100 }}
              onClick={() => {
                handleRefValidation(formData?.reference_code!).then((ress) => {
                  const value = ress.data as boolean;
                  if (value) {
                    onCallBack("continue");
                    setError(false);
                  } else {
                    setError(true);
                  }
                });
              }}
            >
              {action === "create" ? "Criar coleção" : "Guardar"}
            </ButtonAtom>
          </RowAtom>
        </ColumnAtom>
      </RowAtom>
    </GridAtom>
  );
};
