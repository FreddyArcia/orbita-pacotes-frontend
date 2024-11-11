import {
  GroupFields,
  OnChangeSmartGroupValue,
} from "@/components/molecules/form/type";

export const handleRemoveSubGroupFields = async ({
  value,
  groupsFields,
}: {
  value: OnChangeSmartGroupValue;
  groupsFields: GroupFields[];
}) => {
  try {
    if (!value.fieldInfo) return groupsFields;

    const { subGroup, id } = value.fieldInfo;
    if (subGroup && subGroup.subGroupKeyId) {
      const groupIndex = groupsFields.findIndex((group) => group.id === id);

      if (groupIndex === -1) return groupsFields;

      const fieldsList = groupsFields[groupIndex].fields;
      const pattern = `${subGroup.subGroupKeyId}_`;

      const matchingFields = fieldsList.filter((field) =>
        field.name?.startsWith(pattern)
      );

      if (matchingFields.length === 0) return groupsFields;

      const updatedFields = fieldsList.filter(
        (field) =>
          !(
            field.name?.startsWith(pattern)
          )
      );

      const updatedGroup: GroupFields = {
        ...groupsFields[groupIndex],
        fields: updatedFields,
      };

      const updatedGroups = [
        ...groupsFields.slice(0, groupIndex),
        updatedGroup,
        ...groupsFields.slice(groupIndex + 1),
      ];

      return updatedGroups;
    }

    return groupsFields;
  } catch (error) {
    console.error("[handleRemoveSubGroupFields] [error]", error);
    return groupsFields;
  }
};
