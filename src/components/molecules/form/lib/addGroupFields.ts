import { AddGroupFieldsProps, GroupFields } from "../type";
import { v4 } from "uuid";

const addGroupFields = ({
  groupsFields,
  quantity,
  newData,
  groupName,
  subTitle,
  title,
  isSmartGroup,
  addSubGroup,
}: AddGroupFieldsProps): GroupFields[] => {
  const newGroups = Array.from({ length: quantity }, (_, index) => {
    const newFields = newData.map((field) => ({
      ...field,
      name: `${field.name}_${index + 1}`,
    }));

    if (addSubGroup && addSubGroup.length > 0) {
      addSubGroup.forEach(({ groupIndex, subGroupsStructure }) => {
        const targetGroup = newFields[groupIndex];
        if (targetGroup) {
          subGroupsStructure.forEach(
            ({ subGroupName, quantity, structureData }) => {
              const fieldKeyIndex = newFields.findIndex((field) =>
                field.name.startsWith(subGroupName)
              );

              if (fieldKeyIndex !== -1) {
                const newSubGroupFields: any[] = [];
                for (let i = 0; i < quantity; i++) {
                  structureData.forEach((structure) => {
                    const splitName = structure.name.split("_");
                    const baseNameParts = splitName.slice(
                      0,
                      subGroupName.split("_").length
                    );
                    const joinName = [
                      ...baseNameParts,
                      String(i + 1),
                      ...splitName.slice(baseNameParts.length),
                    ].join("_");

                    newSubGroupFields.push({
                      ...structure,
                      name: `${joinName}_${index + 1}`,
                      subGroupKeyId: `${structure.subGroup?.name}_${index + 1}`,
                      subGroup: structure.subGroup ? {
                        ...structure.subGroup,
                        label: `${structure.subGroup?.label} ${index + 1}`,
                      }: undefined,
                    });
                  });
                }
                newFields.splice(fieldKeyIndex, 0, ...newSubGroupFields);
              }
            }
          );
        }
      });
    }

    const newGroup: GroupFields = {
      id: Math.max(...groupsFields.map((group) => group.id)) + index + 1,
      smartGroup: {
        uuid: v4(),
        ref_id: `smart-item-${index + 1}`,
        ref_name: groupName ?? "",
        isLastItem: index + 1 === quantity,
        isFirstItem: index === 0,
        isSmartGroup: isSmartGroup ?? false,
        isEmpty: quantity === 0,
      },
      groupName: groupName
        ? `${groupName}_${index + 1}`
        : `gateway_info_${index + 1}`,
      className: "BlueSubTitle",
      title: title ?? "Passageiros",
      subTitle: subTitle
        ? `${subTitle} ${index + 1}`
        : `Passageiro ${index + 1}`,

      fields: newFields,
    };
    return newGroup;
  });

  return [...groupsFields, ...newGroups];
};

export default addGroupFields;
