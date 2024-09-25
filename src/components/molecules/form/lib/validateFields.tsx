import { check_booking_reference } from "@/api/tools";
import {
  ErrorFrormType,
  FieldsStructure,
  FieldsValueType,
  GroupFields,
  PreDataType,
} from "../type";
import { HTMLInputTypeAttribute } from "react";

export const validateFields = async (
  groupFields: GroupFields[],
  preData: PreDataType,
  externalValidation: boolean
): Promise<ErrorFrormType> => {
  for (const group of groupFields) {
    for (const field of group.fields) {
      const value = preData ? preData[field.name!] : undefined;
      const response = await validateField({
        groupId: group.id,
        field,
        value,
        externalValidation: externalValidation,
      });
      return response;
    }
  }

  return null;
};

export const validateField = async ({
  type,
  groupId,
  field,
  value,
  externalValidation,
}: {
  type?: HTMLInputTypeAttribute;
  groupId?: number;
  field: Partial<FieldsStructure>;
  value: FieldsValueType;
  externalValidation: boolean;
}): Promise<ErrorFrormType | null> => {
  if (field.important) {
    if (value === undefined || value === null) {
      return {
        groupId: groupId!,
        fieldId: field.id!,
        errorMessage: `${field.label} é obrigatório.`,
      };
    }

    switch (type) {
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
              `Deve ter entre ${field.minlength ?? 1} e ${
                field.maxlength ?? 60
              } caracteres.`,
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
              field.textError || `O formato de é inválido.`,
          };
        }
        break;

      case "number":
        if (
          value.toString().length < field.minlength! ||
          value.toString().length > field.maxlength!
        ) {
          return {
            groupId: groupId!,
            fieldId: field.id!,
            errorMessage:
              field.textError ||
              `Debe tener entre ${field.minlength ?? 1} y ${
                field.maxlength ?? 60
              } caracteres.`,
          };
        }
        break;

      case "tel":
        if (
          value.toString().length < field.minlength! ||
          value.toString().length > field.maxlength!
        ) {
          return {
            groupId: groupId!,
            fieldId: field.id!,
            errorMessage:
              field.textError ||
              `Debe tener entre ${field.minlength ?? 1} y ${
                field.maxlength ?? 60
              } caracteres.`,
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
