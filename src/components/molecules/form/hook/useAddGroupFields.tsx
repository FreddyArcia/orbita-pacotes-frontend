import { useMemo } from "react";
import { FieldsStructure, GroupFields } from "../type";

interface UseAddGroupFieldsProps {
  groupsFields: GroupFields[];
  quantity: number;
  newData: FieldsStructure[];
  groupName?: string;
  subTitle?: string;
  title?: string;
  isSmartGroup?: boolean;
}

const useAddGroupFields = ({
  groupsFields,
  quantity,
  newData,
  groupName,
  subTitle,
  title,
  isSmartGroup,
}: UseAddGroupFieldsProps): GroupFields[] => {
  return useMemo(() => {
    const newGroups = Array.from({ length: quantity }, (_, index) => {
      const newGroup: GroupFields = {
        id: Math.max(...groupsFields.map((group) => group.id)) + index + 1,
        isSmartGroup: isSmartGroup,
        groupName: groupName
          ? `${groupName}_${index + 1}`
          : `gateway_info_${index + 1}`,
        className: "BlueSubTitle",
        title: index === 0 ? title ?? "Passageiros" : "",
        subTitle: subTitle
          ? `${subTitle} ${index + 1}`
          : `Passageiro ${index + 1}`,

        fields: newData.map((field) => ({
          ...field,
          name: `${field.name}_${index + 1}`,
        })),
      };
      return newGroup;
    });

    return [...groupsFields, ...newGroups];
  }, [groupsFields, quantity, newData]);
};

export default useAddGroupFields;
