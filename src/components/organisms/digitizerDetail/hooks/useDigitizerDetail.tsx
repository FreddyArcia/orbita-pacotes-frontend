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

export const useDigitizerDetail = () => {
  const { uuid: digitizer_uuid } = useParams();
  const [groupsFields, setGroupsFields] = useState<GroupFields[] | null>(null);

  const handleGroupsFields = async (value: OnChangeSmartGroupValue) => {
    try {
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
    }
  };

  const handleOnCallBack = (data: PreDataType) => {
    console.log("[FORM DATA]", {
      fromData: data,
      groupingFormData: groupingFormData(data),
      digitizer_uuid,
    });
  };

  //INIT
  useEffect(() => {
    if (!groupsFields) {
      const actionValue = { action: "init" };
      handleGroupsFields(actionValue as OnChangeSmartGroupValue);
    }
  }, [groupsFields]);

  return { digitizer_uuid, groupsFields, handleOnCallBack, handleGroupsFields };
};
