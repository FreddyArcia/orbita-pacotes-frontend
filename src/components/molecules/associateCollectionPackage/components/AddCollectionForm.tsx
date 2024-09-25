import {
  GridAtom,
  InputTextAtom,
  LabelAtom,
  TitleAtom,
} from "@/components/atoms";
import { useEffect, useState } from "react";
import { AddCollectionActions } from "./AddCollectionActions";
import TextAtom from "@/components/atoms/text";
import {
  create_collection,
  duplicate_collection,
  update_collection,
} from "@/api/packages/collections";
import {
  CreateCollectionRequest,
  GetCollectionsData,
} from "@/api/packages/collections/type";
import { CloseDialogType, CollectionActionType } from "../type";
import { username } from "@/utils";

export type FormDataProps = Partial<CreateCollectionRequest>;

export const AddCollectionForm = ({
  setAddNewColection,
  handleCloseDialog,
  onlyAdd,
  action,
  data,
}: {
  handleCloseDialog: (action: CloseDialogType) => void;
  setAddNewColection: React.Dispatch<React.SetStateAction<boolean>>;
  onlyAdd?: boolean;
  action: CollectionActionType;
  data?: Partial<GetCollectionsData>;
}) => {
  const [formData, setFormData] = useState<FormDataProps | null>(null);
  const [error, setError] = useState(false);

  const handleOnCallBack = (response: string) => {
    console.log(
      "[AddCollectionActions handleOnCallBack]",
      formData,
      response,
      action
    );
    if (response === "error") {
      setError(true);
    }
    if (response === "continue") {
      if (
        (formData && action === "create") ||
        (formData && action === "associate") ||
        (formData && action === "move")
      ) {
        create_collection({ data: formData as CreateCollectionRequest }).then(
          (response) => {
            if (response) {
              if (onlyAdd) {
                handleCloseDialog("success");
              } else {
                setAddNewColection(false);
              }
            }
          }
        );
      } else if (formData && action === "edit") {
        const preData = {
          data: {
            ...(formData as CreateCollectionRequest),
            collection_uuid: data?.collection_uuid!,
          },
        };
        update_collection(preData).then((response) => {
          if (response) handleCloseDialog("success");
        });
      } else if (formData && action === "duplicate") {
        const preData = {
          data: {
            ...(formData as CreateCollectionRequest),
            collection_uuid: data?.collection_uuid!,
          },
        };
        duplicate_collection(preData).then((response) => {
          if (response) handleCloseDialog("success");
        });
      }
    }
    if (response === "cancel") {
      if (onlyAdd) {
        handleCloseDialog("cancel");
      } else {
        setAddNewColection(false);
      }
    }
  };

  useEffect(() => {
    if (data) {
      const preData: FormDataProps = {
        reference_code: data.reference_code,
        name: data.person_data![0].name,
        last_name: data.person_data![0].last_name,
        email: data.person_data![0].email,
        phone: data.person_data![0].phone,
      };
      setFormData(preData);
    }
  }, []);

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
        <GridAtom direction="row" gap={3}>
          <GridAtom style={{ flex: 1 }}>
            <LabelAtom htmlFor="name" children={"Nome do cliente"} important />
            <InputTextAtom
              type="text"
              field={{
                id: "name",
                name: "name",
                placeholder: "e.g. João",
                important: true,
                minlength: 3,
              }}
              erroForm={error && !formData?.name}
              defaultValue={formData?.name}
              onChangeCallback={(value) =>
                setFormData({ ...formData, name: value as string })
              }
            />
          </GridAtom>
          <GridAtom style={{ flex: 1 }}>
            <LabelAtom
              htmlFor="last_name"
              children={"Apelido do cliente"}
              important
            />
            <InputTextAtom
              type="text"
              field={{
                id: "ast_name",
                name: "name",
                placeholder: "e.g. João",
                important: true,
                minlength: 3,
              }}
              defaultValue={formData?.last_name}
              erroForm={error && !formData?.last_name}
              onChangeCallback={(value) =>
                setFormData({ ...formData, last_name: value as string })
              }
            />
          </GridAtom>
        </GridAtom>
        <GridAtom direction="row" gap={3}>
          <GridAtom style={{ flex: 1 }}>
            <LabelAtom
              htmlFor="email"
              children={"Email do cliente"}
              important
            />
            <InputTextAtom
              type="email"
              field={{
                id: "email",
                name: "email",
                placeholder: "e.g. orbita@orbitaviagens.com",
                important: true,
                minlength: 3,
              }}
              defaultValue={formData?.email}
              erroForm={error && !formData?.email}
              onChangeCallback={(value) =>
                setFormData({ ...formData, email: value as string })
              }
            />
          </GridAtom>
          <GridAtom style={{ flex: 1 }}>
            <LabelAtom
              htmlFor="phone"
              children={"Número de telemóvel do cliente"}
              important
            />
            <InputTextAtom
              type="tel"
              field={{
                id: "phone",
                name: "phone",
                placeholder: "e.g. +351 253 924 243",
                important: true,
                minlength: 3,
                maxlength: 15,
              }}
              defaultValue={formData?.phone}
              erroForm={error && !formData?.phone}
              onChangeCallback={(value) =>
                setFormData({ ...formData, phone: value as string })
              }
            />
          </GridAtom>
        </GridAtom>
        <GridAtom direction="row" gap={3}>
          <GridAtom style={{ flex: 1 }}>
            <LabelAtom
              htmlFor="code"
              children={"Código de referência"}
              important
            />
            <InputTextAtom
              type="text"
              field={{
                id: "code",
                name: "code",
                placeholder: "e.g. 954876354",
                important: true,
                minlength: 3,
                maxlength: 20,
              }}
              erroForm={error && !formData?.reference_code}
              defaultValue={formData?.reference_code}
              onChangeCallback={(value) =>
                setFormData({ ...formData, reference_code: value as string })
              }
            />
          </GridAtom>
        </GridAtom>
      </GridAtom>
      {error && <>Texto de error</>}

      <AddCollectionActions
        action={action}
        formData={formData}
        onCallBack={handleOnCallBack}
      />
    </GridAtom>
  );
};
