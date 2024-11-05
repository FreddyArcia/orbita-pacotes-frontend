import { FieldsStructure, GroupFields } from "../type";
import {v4} from 'uuid'

interface AddOneGroupFieldsProps {
  groupsFields: GroupFields[];
  previousId: number;
  ref_id: string;
  newData: FieldsStructure[];
  groupName?: string;
  subTitle?: string;
  title?: string;
  isSmartGroup?: boolean;
  isEmpty?: boolean;
}

const addOneGroupField = ({
  groupsFields,
  previousId,
  ref_id,
  newData,
  groupName,
  subTitle,
  title,
  isSmartGroup,
  isEmpty,
}: AddOneGroupFieldsProps): GroupFields[] => {
  const refIndex = isEmpty ? 0 : Number(ref_id.split("-")[2]);
  const insertIndex = groupsFields.findIndex(
    (group) => group.id === previousId
  );
  if (insertIndex === -1) {
    throw new Error("ID no encontrado en el array de grupos");
  }

  const setLastItem = groupsFields.map((group) => {
    if (group.id === previousId) {
      return {
        ...group,
        smartGroup: { ...group?.smartGroup!, isLastItem: false },
      };
    }
    return group;
  });

  const cleanData = isEmpty
    ? setLastItem.filter((group) => group.id !== previousId)
    : setLastItem;

  const newGroup: GroupFields = {
    id: isEmpty ? previousId : previousId + 1,
    smartGroup: {
      uuid: v4(),
      ref_id: `smart-item-${refIndex + 1}`,
      ref_name: groupName ?? "",
      isLastItem: true,
      isFirstItem: isEmpty ? true : false,
      isSmartGroup: isSmartGroup ?? false,
      isEmpty: false,
    },
    groupName: groupName
      ? `${groupName}_${refIndex + 1}`
      : `field_group_${refIndex + 1}`,
    className: "BlueSubTitle",
    title: title ?? "Dados adicionais",
    subTitle: subTitle ? `${subTitle} ${refIndex + 1}` : `${previousId + 1}`,
    fields: newData.map((field) => ({
      ...field,
      default: "",
      name: `${field.name}_${refIndex + 1}`,
    })),
  };

  const updatedGroups = [
    ...cleanData.slice(0, insertIndex + (isEmpty ? 0 : 1)),
    newGroup,
    ...cleanData.slice(insertIndex + (isEmpty ? 0 : 1)),
  ];

  for (let i = insertIndex + 2; i < updatedGroups.length; i++) {
    updatedGroups[i] = { ...updatedGroups[i], id: updatedGroups[i].id + 1 };
  }

  return updatedGroups;
};

export default addOneGroupField;
