import {
  DateInputsAtom,
  GridAtom,
  InputCheckBoxAtom,
  InputTextAtom,
  SelectAtom,
} from "@/components/atoms";
import { FieldsConstructorProps, FieldsStructure, FieldsTypes } from "../type";
import InputRadioAtom from "@/components/atoms/inputRadio";
import {
  parseDateToDayValue,
  parseDayValueToApi,
} from "@/components/atoms/inputDate/hook";
import { useEffect } from "react";
import { FieldStructure } from "./FieldStructure";

export const FieldsConstructor = ({
  groupId,
  errorForm,
  fields,
  setPreData,
  onChangeSmartSubGroup,
}: FieldsConstructorProps) => {

  const handleFieldChange = (fieldName: string, value: any) => {
    setPreData((prev: any) => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  useEffect(() => {
    fields.forEach((field) => {
      if (field.default !== undefined) {
        handleFieldChange(field.name!, field.default);
      }
    });
  }, [fields, setPreData]);

  return (
    <GridAtom
      gap={2}
      direction="row"
      style={{
        flexFlow: "wrap",
      }}
    >
      {fields.map((field: Partial<FieldsStructure>, index: number) => {
        const type = field.type as FieldsTypes;
        const structureData = {
          onChangeSmartSubGroup,
          groupId,
          key: `${groupId}${field.id}_${field.name}_${index + 1}`,
          field,
          index,
        };
        const fieldGeneralDate = {
          id: `${groupId}${field.id}_${field.name}_${index + 1}`,
          placeholder: field.placeholder,
          name: field.name!,
          type: type,
          disabled: false,
          defaultValue: field.default,
          erroForm: field.important && errorForm?.fieldId === field.id,
          important: field.important,
          multiline: type === 'textarea',
          onChangeCallback: (value: string | number) => {
            handleFieldChange(field.name!, value);
          },
        };

        switch (type) {
          case "text":
            return (
              <FieldStructure {...structureData}>
                <InputTextAtom
                  {...fieldGeneralDate}
                  field={{
                    ...field,
                    id: `${groupId}${field.id}_${field.name}_${index + 1}`,
                  }}
                />
              </FieldStructure>
            );
          case "number":
            return (
              <FieldStructure {...structureData}>
                <InputTextAtom
                  {...fieldGeneralDate}
                  field={{
                    ...field,
                    id: `${groupId}${field.id}_${field.name}_${index + 1}`,
                  }}
                />
              </FieldStructure>
            );
          case "radio":
            return (
              <FieldStructure {...structureData}>
                <InputRadioAtom
                  {...fieldGeneralDate}
                  options={field.options!}
                />
              </FieldStructure>
            );
          case "check":
            return (
              <FieldStructure {...structureData}>
                <InputCheckBoxAtom
                  {...fieldGeneralDate}
                  options={field.options!}
                  onChangeCallback={(value) =>
                    handleFieldChange(field.name!, value)
                  }
                />
              </FieldStructure>
            );
          case "date":
            return (
              <FieldStructure {...structureData}>
                <DateInputsAtom
                  {...fieldGeneralDate}
                  defaultValue={
                    field.default.length! === 0
                      ? null
                      : parseDateToDayValue(field.default)
                  }
                  onChangeCallback={(value) =>
                    handleFieldChange(field.name!, parseDayValueToApi(value))
                  }
                />
              </FieldStructure>
            );
          case "select":
            return (
              <FieldStructure {...structureData}>
                <SelectAtom {...fieldGeneralDate} options={field.options!} />
              </FieldStructure>
            );
          case "textarea":
            return (
              <FieldStructure {...structureData}>
                <InputTextAtom
                  {...fieldGeneralDate}
                  field={{
                    ...field,
                    id: `${groupId}${field.id}_${field.name}_${index + 1}`,
                  }}
                  type={"text"}
                />
              </FieldStructure>
            );
          case "email":
            return (
              <FieldStructure {...structureData}>
                <InputTextAtom
                  {...fieldGeneralDate}
                  field={{
                    ...field,
                    id: `${groupId}${field.id}_${field.name}_${index + 1}`,
                  }}
                />
              </FieldStructure>
            );
          case "phone":
            return (
              <FieldStructure {...structureData}>
                <InputTextAtom
                  {...fieldGeneralDate}
                  field={{
                    ...field,
                    id: `${groupId}${field.id}_${field.name}_${index + 1}`,
                  }}
                  type={"tel"}
                />
              </FieldStructure>
            );
          case "password":
            return (
              <FieldStructure {...structureData}>
                <InputTextAtom
                  {...fieldGeneralDate}
                  field={{
                    ...field,
                    id: `${groupId}${field.id}_${field.name}_${index + 1}`,
                  }}
                />
              </FieldStructure>
            );
          default:
            return <FieldStructure {...structureData} />;
        }
      })}
    </GridAtom>
  );
};
