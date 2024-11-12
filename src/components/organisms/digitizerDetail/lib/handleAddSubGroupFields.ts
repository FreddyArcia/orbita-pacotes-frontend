import addOneSubGroupField from "@/components/molecules/form/lib/addOneSubGroupField";
import formFlightScaleInInfo from "../data/formFlightScaleInInfo.json";
import formFlightScaleOutInfo from "../data/formFlightScaleOutInfo.json";
import {
  FieldsStructure,
  GroupFields,
  OnChangeSmartGroupValue,
} from "@/components/molecules/form/type";

export type SubGroupName = "flight_inbound_scale" | "flight_outbound_scale";

export const handleNewSubData = (
  groupName: SubGroupName
): FieldsStructure[] => {
  switch (groupName) {
    case "flight_inbound_scale": {
      return formFlightScaleInInfo;
    }
    case "flight_outbound_scale": {
      return formFlightScaleOutInfo;
    }
  }
};

export const handleAddSubGroupFields = async ({
  value,
  groupsFields,
}: {
  value: OnChangeSmartGroupValue;
  groupsFields: GroupFields[];
}) => {
  try {
    if (!value.fieldInfo) return groupsFields;

    const { subGroup, id } = value.fieldInfo;

    const newGroup = addOneSubGroupField({
      groupsFields: groupsFields,
      smartField: value.fieldInfo.subGroup,
      groupId: id,
      newData: handleNewSubData(subGroup?.subGroup?.name as SubGroupName),
    });

    return newGroup;
  } catch (error) {
    console.error("[handleAddSubGroupFields] [error]", error);
    return groupsFields;
  }
};
