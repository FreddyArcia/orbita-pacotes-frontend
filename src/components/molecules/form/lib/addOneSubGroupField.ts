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

  const buildData = [...newData];
  const currentFieldsName = currentFields[fieldIndex].name!;
  const splitCurrentFieldsName = currentFieldsName.split("_");
  const groupSecuentialId = Number(
    splitCurrentFieldsName[splitCurrentFieldsName.length - 1]
  );

  for (let i = 0; i < buildData.length; i++) {
    const splitName = newData[i]?.name.split("_");
    const baseNameParts = splitName.slice(
      0,
      smartField?.subGroup?.name?.split("_").length
    );

    const joinName = [
      ...baseNameParts,
      String(smartInitId),
      ...splitName.slice(baseNameParts.length),
    ].join("_");

    buildData[i] = {
      ...buildData[i],
      subGroup: !!buildData[i].subGroup
        ? {
            ...buildData[i].subGroup,
            label: `${
              newData[i].subGroup?.label?.split(" ")[0]
            } ${smartInitId}`,
          }
        : undefined,
      subGroupKeyId: `${smartField?.subGroup?.name}_${smartInitId}`,
      name: `${joinName}_${groupSecuentialId}`,
    };
  }

  const updatedFields = [
    ...currentFields.slice(0, fieldIndex),
    ...buildData,
    ...currentFields.slice(fieldIndex),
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
