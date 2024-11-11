import {
  AddSubGroupFieldsProps,
  GroupFields,
} from "../type";

const addGroupFields = ({
  groupsFields,
  groupId,
  smartField,
  newData,
}: AddSubGroupFieldsProps): GroupFields[] => {
  const groupIndex = groupsFields.findIndex((group) => group.id === groupId);
  if (groupIndex === -1) {
    throw new Error("ID no encontrado en el array de grupos");
  }

  const smartFieldId = smartField?.id;
  const fieldIndex = groupsFields[groupIndex].fields.findIndex(
    (field) => field.id === smartFieldId
  );

  if (fieldIndex === -1) {
    throw new Error("ID no encontrado en el array de campos del grupo");
  }

  const currentFields = groupsFields[groupIndex].fields;
  const updatedFields = [
    ...currentFields.slice(0, fieldIndex + 1),
    ...newData,
    ...currentFields.slice(fieldIndex + 1),
  ];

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
};

export default addGroupFields;
