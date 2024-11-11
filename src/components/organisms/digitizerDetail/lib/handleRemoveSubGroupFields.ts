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
    if (subGroup) {
      const groupIndex = groupsFields.findIndex((group) => group.id === id);

      if (groupIndex === -1) {
        console.warn("Grupo no encontrado");
        return groupsFields;
      }

      const fieldsList = groupsFields[groupIndex].fields;

      // Identificar el patrón y obtener los índices de los campos a eliminar
      const pattern = `${subGroup.subGroup?.name}_`;
      const matchingFields = fieldsList.filter(
        (field) => field.id !== subGroup.id && field.name!.startsWith(pattern)
      );

      // Si no hay campos que coincidan, salir
      if (matchingFields.length === 0) return groupsFields;

      // Encontrar el número más alto para los campos coincidentes
      const highestIndex = matchingFields.reduce((max, field) => {
        const parts = field.name?.split("_");
        const index = parseInt(parts![parts?.length! - 1], 10);
        return Math.max(max, index);
      }, 0);

      // Filtrar los campos que no son del índice más alto
      const updatedFields = fieldsList.filter((field) => {
        const parts = field.name?.split("_");
        const index = parseInt(parts![parts?.length! - 1], 10);
        return !(
          field.id !== subGroup.id &&
          field.name?.startsWith(pattern) &&
          index === highestIndex
        );
      });

      console.log("[handleRemoveSubGroupFields]", {
        highestIndex,
        groupIndex,
        updatedFields,
      });

      // Crear una copia del grupo con los campos actualizados
      const updatedGroup: GroupFields = {
        ...groupsFields[groupIndex],
        fields: updatedFields,
      };

      // Crear una nueva lista de grupos con el grupo actualizado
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
