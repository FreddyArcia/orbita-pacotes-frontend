import { GridAtom, TitleAtom } from "@/components/atoms";
import TextAtom from "@/components/atoms/text";
import {
  CreateCollectionRequest,
  GetCollectionsData,
} from "@/api/packages/collections/type";
import { CloseDialogType, CollectionActionType } from "../type";
import { username } from "@/utils";
import { FormModule } from "../../form";
import fieldData from "../data/fieldsData.json";
import { useAddCollectionForm } from "../hooks/useAddCollectionForm";

export type FormDataProps = Partial<CreateCollectionRequest>;

export interface AddCollectionFormProps {
  handleCloseDialog: (action: CloseDialogType) => void;
  setAddNewColection: React.Dispatch<React.SetStateAction<boolean>>;
  onlyAdd?: boolean;
  action: CollectionActionType;
  data?: Partial<GetCollectionsData>;
}

export const AddCollectionForm = (props: AddCollectionFormProps) => {
  const { action } = props;
  const { handleOnCallBack, loading, defaultFormData, error } =
    useAddCollectionForm({ ...props, fieldData });

  return (
    <GridAtom gap={3} style={{ width: "100%" }}>
      {action === "create" && (
        <GridAtom gap={3}>
          <TitleAtom type="h2">Criar nova coleção</TitleAtom>
          <TextAtom>Agente: {username}</TextAtom>
        </GridAtom>
      )}
      {action === "duplicate" && (
        <GridAtom gap={3}>
          <TitleAtom type="h2">Duplicar coleção</TitleAtom>
          <TextAtom>
            Os pacotes adicionados à coleção de origem serão copiados para a
            nova coleção.
          </TextAtom>
        </GridAtom>
      )}
      {action === "edit" && (
        <GridAtom gap={3}>
          <TitleAtom type="h2">Editar coleção</TitleAtom>
          <TextAtom>Agente: {username}</TextAtom>
        </GridAtom>
      )}
      <GridAtom gap={3}>
        <FormModule
          actionBtnLabel={action === "create" ? "Criar coleção" : "Guardar"}
          externalApproval={true}
          actionBackBtnLabel="Cancelar"
          groupsFields={defaultFormData ?? fieldData}
          onCallBack={(data) => handleOnCallBack("continue", data)}
          onGoBackCallBack={() => handleOnCallBack("cancel")}
          error={error}
          loading={loading}
        />
      </GridAtom>
    </GridAtom>
  );
};
