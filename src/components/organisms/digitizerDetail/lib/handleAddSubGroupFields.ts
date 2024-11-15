import addOneSubGroupField from "@/components/molecules/form/lib/addOneSubGroupField";
import formFlightScaleInfo from "../data/formFlightScaleInfo.json";
import {
  FieldsStructure,
  GroupFields,
  OnChangeSmartGroupValue,
} from "@/components/molecules/form/type";

export type SubGroupName = "flight_scale";

export const handleNewSubData = (
  groupName: SubGroupName
): FieldsStructure[] => {
  switch (groupName) {
    case "flight_scale": {
      return formFlightScaleInfo;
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
