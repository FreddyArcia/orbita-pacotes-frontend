import { useEffect, useState } from "react";
import { FormDataProps } from "../components/AddCollectionForm";
import {
  CreateCollectionRequest,
  GetCollectionsData,
} from "@/api/packages/collections/type";
import {
  create_collection,
  duplicate_collection,
  update_collection,
} from "@/api/packages/collections";
import { CloseDialogType, CollectionActionType } from "../type";
import { delay } from "@/utils";
import { ErrorFrormType, GroupFields, PreDataType } from "../../form/type";
import { updateFormWithDefaults } from "../../form/lib/updateFormWithDefaults";
import { check_collection_reference } from "@/api/tools";

export const useAddCollectionForm = ({
  setAddNewColection,
  handleCloseDialog,
  onlyAdd,
  action,
  data,
  fieldData,
}: {
  handleCloseDialog: (action: CloseDialogType) => void;
  setAddNewColection: React.Dispatch<React.SetStateAction<boolean>>;
  onlyAdd?: boolean;
  action: CollectionActionType;
  data?: Partial<GetCollectionsData>;
  fieldData: GroupFields[];
}) => {
  const [defaultFormData, setDefaultFormData] = useState<GroupFields[] | null>(
    null
  );
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<ErrorFrormType[] | null>(null);

  const handleCreateCollection = (formData: FormDataProps) => {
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
      .finally(() => {
        delay(700).then(() => setLoading(false));
      });
  };

  const handleEditCollection = (formData: FormDataProps) => {
    const preData = {
      data: {
        ...(formData as CreateCollectionRequest),
        collection_uuid: data?.collection_uuid!,
      },
    };
    update_collection(preData)
      .then((response) => {
        if (response) handleCloseDialog("success");
      })
      .finally(() => {
        delay(700).then(() => setLoading(false));
      });
  };

  const handleDuplicateCollection = (formData: FormDataProps) => {
    const preData = {
      data: {
        ...(formData as CreateCollectionRequest),
        collection_uuid: data?.collection_uuid!,
      },
    };
    duplicate_collection(preData)
      .then((response) => {
        if (response) handleCloseDialog("success");
      })
      .finally(() => {
        delay(700).then(() => setLoading(false));
      });
  };

  const handleFormatingData = (
    formLocalData?: PreDataType
  ): FormDataProps | undefined => {
    if (formLocalData) {
      const typeData = formLocalData as FormDataProps;
      const preData: FormDataProps = { ...typeData };
      return preData;
    }
  };

  const validateRef = async (value: string) => {
    const response = await check_collection_reference(value as string);
    const data = response.data as boolean;
    if (!data) {
      return {
        groupId: 1,
        fieldId: 5,
        fieldName: "reference_code",
        errorMessage: `O referência já está a ser utilizada!!`,
      };
    }
    return null;
  };

  const handleOnCallBack = (response: string, formLocalData?: PreDataType) => {
    setLoading(true);
    const formData = handleFormatingData(formLocalData);

    if (response === "continue" && formData) {
      if (action === "edit") {
        if (data?.reference_code !== formData.reference_code) {
          validateRef(formData.reference_code!)
            .then((error) => {
              if (error) {
                setError([error]);
              } else {
                setError(null);
                handleEditCollection(formData);
              }
            })
            .finally(() => {
              delay(700).then(() => setLoading(false));
            });
        } else {
          handleEditCollection(formData);
        }
      } else {
        validateRef(formData.reference_code!)
          .then((error) => {
            if (error) {
              setError([error]);
            } else {
              setError(null);
              if (action === "duplicate") {
                handleDuplicateCollection(formData);
              } else {
                handleCreateCollection(formData);
              }
            }
          })
          .finally(() => {
            delay(700).then(() => setLoading(false));
          });
      }
    } else if (response === "cancel") {
      if (onlyAdd) {
        handleCloseDialog("cancel");
      } else {
        setAddNewColection(false);
        setLoading(false);
      }
    } else {
      setLoading(false);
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
      console.log(
        "[setDefaultFormData]",
        updateFormWithDefaults(fieldData, [preData])
      );
      setDefaultFormData(updateFormWithDefaults(fieldData, [preData]));
    }
  }, []);

  return { handleOnCallBack, loading, defaultFormData, error };
};
