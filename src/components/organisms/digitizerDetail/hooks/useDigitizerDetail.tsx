import {
  GroupFields,
  OnChangeSmartGroupValue,
  PreDataType,
} from "@/components/molecules/form/type";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GroupQuantity, buildGroupsFields } from "../lib/buildGroupsFields";
import { handleAddGroupFields } from "../lib/handleAddGroupFields";
import { handleRemoveGroupFields } from "../lib/handleRemoveGroupFields";
import { groupingFormData } from "@/components/molecules/form/lib/transformData";
import { useCourier } from "@/lib/CourierContext";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";
import {
  handleAddSubGroupFields,
  handleNewSubData,
} from "../lib/handleAddSubGroupFields";
import { get_digitizer_detail } from "@/api/packages/digitizers";
import { handleRemoveSubGroupFields } from "../lib/handleRemoveSubGroupFields";

export const useDigitizerDetail = () => {
  const { setCourier } = useCourier();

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
            const quantity: GroupQuantity = {
              housing: 2,
              flight: 1,
              gateway: 3,
              service: 4,
              terms: 2,
            };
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
    try {
      if (request_uuid) {
        const result = get_digitizer_detail({ request_uuid: request_uuid });
        console.log("[fetchData]", result);
      }
    } catch (error) {
      console.error(error);
    } finally {
    }
  };

  //INIT
  useEffect(() => {
    fetchData();
  }, [request_uuid]);

  useEffect(() => {
    if (!groupsFields) {
      const actionValue = { action: "init" };
      handleGroupsFields(actionValue as OnChangeSmartGroupValue);
    }
  }, [groupsFields]);

  return {
    loading,
    request_uuid,
    groupsFields,
    deleteDialog,
    handleGroupsFields,
    validateFieldsDialog,
  };
};
