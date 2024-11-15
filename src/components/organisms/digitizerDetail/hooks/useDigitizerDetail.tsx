import {
  GroupFields,
  GroupedDataType,
  OnChangeSmartGroupValue,
  PreDataType,
} from "@/components/molecules/form/type";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  groupingFormData,
  ungroupingFormData,
} from "@/components/molecules/form/lib/transformData";
import { Courier, useCourier } from "@/lib/CourierContext";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import {
  delete_parser_result,
  get_digitizer_detail,
  validate_parser_result,
} from "@/api/packages/digitizers";
import {
  DigitizerDetailFiles,
  DigitizerDetailParser,
  GetDigitizerDetailData,
} from "@/api/packages/digitizers/type";
import { updateFormWithDefaults } from "@/components/molecules/form/lib/updateFormWithDefaults";
import { handleSubGroupsFields } from "../lib/handleSubGroupsFields";
import { handleGroupsFields } from "../lib/handleGroupsFields";
import { navigateTo } from "@/utils";

export const fieldsDialog = (
  setCourier: (courier: Courier) => void,
  setLoading: (value: React.SetStateAction<boolean>) => void
) => {
  setCourier({
    isOpen: true,
    type: "dialog",
    size: "small",
    contentNode: (
      <DialogTemplate
        title="Validar formulário de reserva"
        description="Reserva será adicionada ao sistema. Informações não serão editáveis."
        textBtn="Validar"
        isLoading={false}
        onCancelBack={() => {
          setLoading(false);
          setCourier({ isOpen: false, type: "dialog" });
        }}
        onCallBack={() => {
          setLoading(false);
          setCourier({ isOpen: false, type: "dialog" });
        }}
      />
    ),
  });
};

export const useDigitizerDetail = () => {
  const { courier, setCourier } = useCourier();
  const [filesData, setFilesData] = useState<DigitizerDetailFiles | null>(null);
  const [parserResultData, setParserResultData] =
    useState<DigitizerDetailParser | null>(null);
  const { uuid: request_uuid } = useParams();
  const [groupsFields, setGroupsFields] = useState<GroupFields[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const showSnackbar = (message: string) => {
    setTimeout(() => {
      setCourier({
        ...courier,
        isOpen: true,
        duration: 3000,
        type: "snackbar",
        severity: "success",
        message,
      });
    }, 100);
  };

  const fetchValidate = async (data: GroupedDataType, request_uuid: string) => {
    try {
      const response = await validate_parser_result({
        data,
        request_uuid: request_uuid,
      });
      if (response) {
        setCourier({ isOpen: false, type: "dialog" });
        showSnackbar(`Validação correta.`);
        navigateTo('/digitizer')
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const validateFieldsDialog = async (data: PreDataType) => {
    console.info("[FORM DATA]", {
      fromData: data,
      groupingFormData: groupingFormData(data),
      request_uuid,
    });

    setLoading(true);
    setCourier({
      isOpen: true,
      type: "dialog",
      size: "small",
      contentNode: (
        <DialogTemplate
          title="Validar formulário de reserva"
          description="Reserva será adicionada ao sistema. Informações não serão editáveis."
          textBtn="Validar"
          isLoading={false}
          onCancelBack={() => {
            setLoading(false);
            setCourier({ isOpen: false, type: "dialog" });
          }}
          onCallBack={async () => {
            await fetchValidate(groupingFormData(data), request_uuid!);
          }}
        />
      ),
    });
  };

  const handleDelete = async (request_uuid: string, bucket_name: string) => {
    try {
      const preData = {
        request_uuid,
        bucket_name,
      };
      console.log(preData);
      const response = await delete_parser_result(preData);
      if (response) {
        showSnackbar(`A reserva foi desassociada.`);
        setCourier({ isOpen: false, type: "dialog", contentNode: undefined });
        navigateTo("/digitizer");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteDialog = (request_uuid: string, bucket_name: string) => {
    setLoading(true);
    setCourier({
      isOpen: true,
      type: "dialog",
      severity: "warning",
      size: "small",
      contentNode: (
        <DialogTemplate
          title="Eliminar digitalização de reserva?"
          description="Esta ação será permanente."
          textBtn="Eliminar"
          isLoading={false}
          actionBtnColor="warning"
          onCancelBack={() => {
            setLoading(false);
            setCourier({ isOpen: false, type: "dialog" });
          }}
          onCallBack={() => {
            handleDelete(request_uuid, bucket_name);
          }}
        />
      ),
    });
  };

  const handleFormGroups = async (value: OnChangeSmartGroupValue) => {
    if (!value.isSubGroup) {
      handleGroupsFields({
        value,
        groupsFields,
        parserResultData,
        setGroupsFields,
        setLoading,
      });
    } else {
      handleSubGroupsFields({
        value,
        groupsFields,
        setGroupsFields,
        setLoading,
      });
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      if (request_uuid) {
        const result = await get_digitizer_detail({
          request_uuid: request_uuid,
        });
        if (!result.data || !result) {
          setError(true);
        } else {
          setError(false);
        }
        const data = result.data as GetDigitizerDetailData;
        setFilesData(data.files ?? null);
        setParserResultData(data.parser_result ?? null);
      }
    } catch (error) {
      console.error(error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const defaultFormData = useMemo(() => {
    if (!parserResultData || !groupsFields) return groupsFields;
    const transformDefaultDataData = ungroupingFormData(
      parserResultData.processed_json as GroupedDataType
    );
    const defaultGroupsFieldsData = updateFormWithDefaults(groupsFields, [
      transformDefaultDataData,
    ]);
    return defaultGroupsFieldsData;
  }, [parserResultData, groupsFields]);

  //INIT
  useEffect(() => {
    if (!loading) {
      setLoading(true);
      fetchData();
    }
  }, [request_uuid]);

  useEffect(() => {
    if (!groupsFields && parserResultData && !loading) {
      const actionValue = { action: "init" };
      handleFormGroups(actionValue as OnChangeSmartGroupValue);
    }
  }, [parserResultData]);

  return {
    error,
    defaultFormData,
    filesData,
    parserResultData,
    loading,
    request_uuid,
    deleteDialog,
    handleFormGroups,
    validateFieldsDialog,
  };
};
