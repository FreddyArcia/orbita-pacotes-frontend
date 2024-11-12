import {
  GroupFields,
  GroupedDataType,
  OnChangeSmartGroupValue,
  PreDataType,
} from "@/components/molecules/form/type";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { GroupQuantity, buildGroupsFields } from "../lib/buildGroupsFields";
import { handleAddGroupFields } from "../lib/handleAddGroupFields";
import { handleRemoveGroupFields } from "../lib/handleRemoveGroupFields";
import {
  groupingFormData,
  ungroupingFormData,
} from "@/components/molecules/form/lib/transformData";
import { useCourier } from "@/lib/CourierContext";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import {
  handleAddSubGroupFields,
  handleNewSubData,
} from "../lib/handleAddSubGroupFields";
import { get_digitizer_detail } from "@/api/packages/digitizers";
import { handleRemoveSubGroupFields } from "../lib/handleRemoveSubGroupFields";
import {
  DigitizerDetailFiles,
  DigitizerDetailParser,
  GetDigitizerDetailData,
} from "@/api/packages/digitizers/type";
import { updateFormWithDefaults } from "@/components/molecules/form/lib/updateFormWithDefaults";

export const useDigitizerDetail = () => {
  const { setCourier } = useCourier();
  const [filesData, setFilesData] = useState<DigitizerDetailFiles | null>(null);
  const [parserResultData, setParserResultData] =
    useState<DigitizerDetailParser | null>(null);

  const { uuid: request_uuid } = useParams();
  const [groupsFields, setGroupsFields] = useState<GroupFields[] | null>(null);
  const [loading, setLoading] = useState(false);

  const validateFieldsDialog = (data: PreDataType) => {
    console.log("[FORM DATA]", {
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
          onCallBack={() => {
            setLoading(false);
            setCourier({ isOpen: false, type: "dialog" });
          }}
        />
      ),
    });
  };

  const deleteDialog = () => {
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
            setLoading(false);
            setCourier({ isOpen: false, type: "dialog" });
          }}
        />
      ),
    });
  };

  const handleGroupsFields = async (value: OnChangeSmartGroupValue) => {
    if (!value.isSubGroup) {
      try {
        setLoading(true);
        switch (value.action) {
          case "init": {
            let quantity: GroupQuantity = {
              hotel: 0,
              flight: 0,
              guest: 0,
              service: 0,
              terms: 0,
            };
            if (parserResultData) {
              const { processed_json } = parserResultData;
              Object.keys(processed_json).forEach((groupKey) => {
                const groupName = groupKey.replace(
                  "_data",
                  ""
                ) as keyof GroupQuantity;

                if (groupName in quantity) {
                  const intQuantity =
                    processed_json[`${groupName}_data`]?.length!;
                  quantity = { ...quantity, [groupName]: intQuantity };
                }
              });
            }
            const addSubGroupData = [
              {
                groupName: "flight",
                groupIndex: 0,
                subGroupsStructure: [
                  {
                    subGroupName: "flight_outbound_scale",
                    quantity: 1,
                    structureData: handleNewSubData("flight_outbound_scale"),
                  },
                  {
                    subGroupName: "flight_inbound_scale",
                    quantity: 2,
                    structureData: handleNewSubData("flight_inbound_scale"),
                  },
                ],
              },
            ];
            const newGroupFields = await buildGroupsFields({
              quantity,
              addSubGroupData,
            });
            if (newGroupFields) {
              setGroupsFields(newGroupFields);
            }
            break;
          }
          case "add": {
            if (value.fieldInfo && groupsFields) {
              const newGroupFields = await handleAddGroupFields({
                value: value,
                groupsFields: groupsFields,
              });
              setGroupsFields(newGroupFields);
            }
            break;
          }
          case "remove": {
            if (value.fieldInfo && groupsFields) {
              const newGroupFields = await handleRemoveGroupFields({
                value: value,
                groupsFields: groupsFields,
              });
              setGroupsFields(newGroupFields);
            }
            break;
          }
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    } else {
      try {
        switch (value.action) {
          case "add": {
            if (value.fieldInfo && groupsFields) {
              const newGroupFields = await handleAddSubGroupFields({
                value: value,
                groupsFields: groupsFields,
              });
              setGroupsFields(newGroupFields);
            }
            break;
          }
          case "remove": {
            if (value.fieldInfo && groupsFields) {
              const newGroupFields = await handleRemoveSubGroupFields({
                value: value,
                groupsFields: groupsFields,
              });
              setGroupsFields(newGroupFields);
            }
            break;
          }
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      if (request_uuid) {
        const result = await get_digitizer_detail({
          request_uuid: request_uuid,
        });
        const data = result.data as GetDigitizerDetailData;
        if (data) {
          setFilesData(data.files ?? null);
          setParserResultData(data.parser_result ?? null);
        }
      }
    } catch (error) {
      console.error(error);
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
      handleGroupsFields(actionValue as OnChangeSmartGroupValue);
    }
  }, [parserResultData]);

  return {
    defaultFormData,
    filesData,
    parserResultData,
    loading,
    request_uuid,
    deleteDialog,
    handleGroupsFields,
    validateFieldsDialog,
  };
};
