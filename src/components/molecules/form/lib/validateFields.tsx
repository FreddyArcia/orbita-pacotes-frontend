import { check_booking_reference } from "@/api/tools";
import {
  ErrorFrormType,
  FieldsStructure,
  FieldsValueType,
  GroupFields,
  PreDataType,
} from "../type";

export const validateFields = async (
  groupFields: GroupFields[],
  preData: PreDataType,
  externalValidation: boolean
): Promise<ErrorFrormType> => {
  for (const group of groupFields) {
    for (const field of group.fields) {
      const value = preData ? preData[field.name!] : undefined;
      const response = await validateField({ groupId: group.id, field, value, externalValidation: externalValidation });
      return response;
    }
  }

  return null;
};

export const validateField = async ({
  groupId,
  field,
  value,
  externalValidation
}: {
  groupId?: number;
  field: Partial<FieldsStructure>;
  value: FieldsValueType;
  externalValidation: boolean
}): Promise<ErrorFrormType | null> => {

  if (field.important) {
    if (value === undefined || value === null) {
      return {
        groupId: groupId!,
        fieldId: field.id!,
        errorMessage: `${field.label} é obrigatório.`,
      };
    }

    switch (field.type) {
      case "text":
        if (
          value.toString().length < field.minlength! ||
          value.toString().length > field.maxlength!
        ) {
          return {
            groupId: groupId!,
            fieldId: field.id!,
            errorMessage:
              field.textError ||
              `Debe tener entre ${field.minlength} y ${field.maxlength} caracteres.`,
          };
        }
        if (field.validate?.externalValidation && externalValidation) {
          if (field.name === "agency_ref") {
            const reponse = await check_booking_reference(value as string);
            if (!reponse.data) {
              return {
                groupId: groupId!,
                fieldId: field.id!,
                errorMessage:
                  field.textError ||
                  `Esta referência já está a ser utilizada!!`,
              };
            }
          }
        }
        break;

      case "email":
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (typeof value !== "string" || !emailRegex.test(value)) {
          return {
            groupId: groupId!,
            fieldId: field.id!,
            errorMessage:
              field.textError || `El formato de ${field.label} no es válido.`,
          };
        }
        break;

      case "number":
        if (
          Number(value) < field.minlength! ||
          Number(value) > field.maxlength!
        ) {
          return {
            groupId: groupId!,
            fieldId: field.id!,
            errorMessage:
              field.textError || `${field.label} debe ser un número.`,
          };
        }
        break;

      default:
        // Si el tipo de campo no es reconocido, podríamos simplemente continuar o lanzar un error
        break;
    }
  }

  return null;
};
