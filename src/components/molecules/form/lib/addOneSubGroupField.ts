import { AddOneSubGroupFieldsProps, GroupFields } from "../type";

const addOneSubGroupField = ({
  groupsFields,
  smartField,
  groupId,
  newData,
}: AddOneSubGroupFieldsProps): GroupFields[] => {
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

  let smartInitId = 1;
  let existSubGroupKeyId = false;

  currentFields.forEach((item) => {
    if (item.subGroupKeyId) {
      const splitKey = item.subGroupKeyId.split("_");
      const keyId = splitKey[splitKey.length - 1];
      splitKey.pop();
      const baseKey = splitKey.join("_");
      
      if (smartField?.subGroup?.name === baseKey) {
        existSubGroupKeyId = true;
        smartInitId = Number(keyId) + 1;
      }
    }
  });

  const newCurrentIndexField = existSubGroupKeyId
    ? fieldIndex + (smartField?.subGroup?.fieldQuantity! * (smartInitId - 1)) + 1
    : fieldIndex + 1;

  for (let i = 0; i < newData.length; i++) {
    console.log(newData[i]?.name)
    newData[i] = {
      ...newData[i],
      subGroupKeyId: `${smartField?.subGroup?.name}_${smartInitId}`,
      name: `${newData[i]?.name}_${groupIndex}_${smartInitId}`
    };
  }

  const updatedFields = [
    ...currentFields.slice(0, newCurrentIndexField),
    ...newData,
    ...currentFields.slice(newCurrentIndexField),
  ];

  for (let i = 0; i < updatedFields.length; i++) {
    updatedFields[i] = { ...updatedFields[i], id: i + 1 };
  }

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


export default addOneSubGroupField;
