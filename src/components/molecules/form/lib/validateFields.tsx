import { ErrorFrormType, GroupFields, PreDataType } from "../type";

export function validateFields(
  groupFields: GroupFields[],
  preData: PreDataType
): ErrorFrormType {
  for (const group of groupFields) {
    for (const field of group.fields) {
      if (field.important) {
        const value = preData ? preData[field.name] : undefined;

        if (value === undefined || value === null) {
          return {
            groupId: group.id,
            fieldId: field.id,
            errorMessage: `${field.label} é obrigatório.`,
          };
        }

        switch (field.type) {
          case "text":
            if (
              typeof value !== "string" ||
              value.length < field.minlength ||
              value.length > field.maxlength
            ) {
              return {
                groupId: group.id,
                fieldId: field.id,
                errorMessage:
                  field.textError ||
                  `${field.label} debe tener entre ${field.minlength} y ${field.maxlength} caracteres.`,
              };
            }
            break;

          case "email":
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (typeof value !== "string" || !emailRegex.test(value)) {
              return {
                groupId: group.id,
                fieldId: field.id,
                errorMessage:
                  field.textError ||
                  `El formato de ${field.label} no es válido.`,
              };
            }
            break;

          case "number":
            if (
              Number(value) < field.minlength ||
              Number(value) > field.maxlength
            ) {
              return {
                groupId: group.id,
                fieldId: field.id,
                errorMessage:
                  field.textError || `${field.label} debe ser un número.`,
              };
            }
            break;

          // Añade más validaciones según los tipos de campos necesarios

          default:
            // Si el tipo de campo no es reconocido, podríamos simplemente continuar o lanzar un error
            break;
        }
      }
    }
  }

  return null;
}
