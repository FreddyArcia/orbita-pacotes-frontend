import { useMemo } from "react";
import { FieldsStructure, GroupFields } from "..";

interface UseAddGroupFieldsProps {
  groupsFields: GroupFields[];
  quantity: number;
  fieldsTemplate: FieldsStructure[];
}

const useAddGroupFields = ({
  groupsFields,
  quantity,
  fieldsTemplate,
}: UseAddGroupFieldsProps): GroupFields[] => {
  return useMemo(() => {
    const newGroups = Array.from({ length: quantity }, (_, index) => {
      const newGroup: GroupFields = {
        id: Math.max(...groupsFields.map((group) => group.id)) + index + 1,
        groupName: `gateway_info_${index + 1}`,
        title: index === 0 ? "Passageiros" : "",
        subTitle: `Passageiro ${index + 1}`,
        fields: fieldsTemplate.map((field) => ({
          ...field,
          name: `${field.name}_${index + 1}`,
        })),
      };
      return newGroup;
    });

    return [...groupsFields, ...newGroups];
  }, [groupsFields, quantity, fieldsTemplate]);
};

export default useAddGroupFields;
