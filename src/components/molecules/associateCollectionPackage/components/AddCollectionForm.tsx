import {
  GridAtom,
  InputTextAtom,
  LabelAtom,
  TitleAtom,
} from "@/components/atoms";
import { useState } from "react";
import { AddCollectionActions } from "./AddCollectionActions";
import { CloseDialogType, CollectionActionType } from "..";
import TextAtom from "@/components/atoms/text";
import { create_collection } from "@/api/packages/collections";
import { CreateCollectionRequest } from "@/api/packages/collections/type";

export type FormDataProps = Partial<CreateCollectionRequest>;

export const AddCollectionForm = ({
  setAddNewColection,
  handleCloseDialog,
  onlyAdd,
  action,
}: {
  handleCloseDialog: (action: CloseDialogType) => void;
  setAddNewColection: React.Dispatch<React.SetStateAction<boolean>>;
  onlyAdd?: boolean;
  action: CollectionActionType;
}) => {
  const [formData, setFormData] = useState<FormDataProps | null>(null);
  const [error, setError] = useState(false);

  const handleOnCallBack = (data: string) => {
    if (data === "error") {
      setError(true);
    }
    if (data === "continue") {
      if (formData) {
        create_collection({ data: formData as CreateCollectionRequest })
          .then((response) => {
            if (response) {
              if (onlyAdd) {
                handleCloseDialog("success");
              } else {
                setAddNewColection(false);
              }
            }
          })
          .catch(() => {
            handleCloseDialog("error");
          });
      }
    }
    if (data === "cancel") {
      if (onlyAdd) {
        handleCloseDialog("cancel");
      } else {
        setAddNewColection(false);
      }
    }
  };
  return (
    <GridAtom gap={3} style={{ width: "100%" }}>
      {action === "create" && (
        <GridAtom gap={3}>
          <TitleAtom type="h2">Criar nova coleção</TitleAtom>
          <TextAtom>Agente: Nome do agente</TextAtom>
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
          <TextAtom>Agente: Nome do agente</TextAtom>
        </GridAtom>
      )}
      <GridAtom gap={3}>
        <GridAtom direction="row" gap={3}>
          <GridAtom style={{ flex: 1 }}>
            <LabelAtom htmlFor="name" children={"Nome do cliente"} important />
            <InputTextAtom
              id="name"
              type="text"
              name="name"
              erroForm={error && !formData?.name}
              placeholder="e.g. João"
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
              id="ast_name"
              type="text"
              name="name"
              erroForm={error && !formData?.last_name}
              placeholder="e.g. Santos"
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
              id="email"
              type="email"
              name="email"
              erroForm={error && !formData?.email}
              placeholder="e.g. orbita@orbitaviagens.com"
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
              id="phone"
              type="tel"
              name="phone"
              erroForm={error && !formData?.phone}
              placeholder="e.g. +351 253 924 243"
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
              id="code"
              type="text"
              name="code"
              erroForm={error && !formData?.reference_code}
              defaultValue={formData?.reference_code}
              placeholder="e.g. 954876354"
              onChangeCallback={(value) =>
                setFormData({ ...formData, reference_code: value as string })
              }
            />
          </GridAtom>
        </GridAtom>
      </GridAtom>
      {error && <>Texto de error</>}
      <AddCollectionActions formData={formData} onCallBack={handleOnCallBack} />
    </GridAtom>
  );
};
