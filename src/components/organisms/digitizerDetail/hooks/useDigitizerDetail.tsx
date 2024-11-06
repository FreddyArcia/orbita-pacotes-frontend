import {
  GroupFields,
  OnChangeSmartGroupValue,
  PreDataType,
} from "@/components/molecules/form/type";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { buildGroupsFields } from "../lib/buildGroupsFields";
import { handleAddGroupFields } from "../lib/handleAddGroupFields";
import { handleRemoveGroupFields } from "../lib/handleRemoveGroupFields";
import { groupingFormData } from "@/components/molecules/form/lib/transformData";
import { useCourier } from "@/lib/CourierContext";
import { DialogTemplate } from "@/components/atoms/dialog/components/templates";

export const useDigitizerDetail = () => {
  const { setCourier } = useCourier();

  const { uuid: digitizer_uuid } = useParams();
  const [groupsFields, setGroupsFields] = useState<GroupFields[] | null>(null);
  const [loading, setLoading] = useState(false);

  const validateFieldsDialog = (data: PreDataType) => {
    console.log("[FORM DATA]", {
      fromData: data,
      groupingFormData: groupingFormData(data),
      digitizer_uuid,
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
    try {
      setLoading(true);
      switch (value.action) {
        case "init": {
          const quantity = { housing: 2, gateway: 3, service: 4, terms: 2 };
          const newGroupFields = await buildGroupsFields(quantity);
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
  };

  //INIT
  useEffect(() => {
    if (!groupsFields) {
      const actionValue = { action: "init" };
      handleGroupsFields(actionValue as OnChangeSmartGroupValue);
    }
  }, [groupsFields]);

  return {
    loading,
    digitizer_uuid,
    groupsFields,
    deleteDialog,
    handleGroupsFields,
    validateFieldsDialog,
  };
};
