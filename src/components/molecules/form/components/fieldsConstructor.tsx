import {
  DateInputsAtom,
  GridAtom,
  InputCheckBoxAtom,
  InputTextAtom,
  LabelAtom,
  SelectAtom,
} from "@/components/atoms";
import {
  ErrorFrormType,
  FieldsStructure,
  FieldsTypes,
  FieldsValueType,
} from "../type";
import InputRadioAtom from "@/components/atoms/inputRadio";
import {
  parseDateToDayValue,
  parseDayValueToApi,
} from "@/components/atoms/inputDate/hook";
import useWindowSize from "@/hooks/useWindowSize";
import { useEffect } from "react";

const sizeWidth = (columnSize: number): string => {
  const percentage = (columnSize / 12) * 100;
  return `${percentage}%`;
};

const FieldConstructor = ({
  groupId,
  field,
  children,
  index,
}: {
  groupId: string;
  field: Partial<FieldsStructure>;
  children: React.ReactNode;
  index: number;
}) => {
  const { width } = useWindowSize();
  return (
    <GridAtom
      gap={1}
      style={{
        flex: `${field.columnSize} 0 calc(${sizeWidth(
          field.columnSize!
        )} - 0px)`,
        width: `auto`,
        minWidth: 220,
        maxWidth:
          width > 1023
            ? `calc(${sizeWidth(field.columnSize!)} - 16px)`
            : width > 790
            ? `calc(${sizeWidth(field.columnSize! + 1)} - 10.5px)`
            : width > 490
            ? `calc(${sizeWidth(field.columnSize! + 3)} - 8px)`
            : `100%`,
      }}
    >
      <LabelAtom
        htmlFor={`${groupId}${field.id}_${field.name}_${index + 1}`}
        important={field.important}
      >
        {field.label}
      </LabelAtom>
      {children}
    </GridAtom>
  );
};

export const FieldsConstructor = ({
  groupId,
  errorForm,
  fields,
  setPreData,
}: {
  groupId: string;
  errorForm: ErrorFrormType;
  fields: Array<Partial<FieldsStructure>>;
  setPreData: React.Dispatch<
    React.SetStateAction<{
      [key: string]: FieldsValueType;
    } | null>
  >;
}) => {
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
    <GridAtom gap={2} direction="row" style={{ flexFlow: "wrap" }}>
      {fields.map((field: Partial<FieldsStructure>, index: number) => {
        const type = field.type as FieldsTypes;
        const defaultTextValue = field.default as string;
        const defaultNumberValue = field.default as number;

        switch (type) {
          case "text":
            return (
              <FieldConstructor
                groupId={groupId}
                key={`${field.id}_${index + 1}`}
                field={field}
                index={index}
              >
                <InputTextAtom
                  field={{
                    ...field,
                    id: `${groupId}${field.id}_${field.name}_${index + 1}`,
                  }}
                  type={field.type}
                  disabled={false}
                  defaultValue={defaultTextValue}
                  erroForm={field.important && errorForm?.fieldId === field.id}
                  onChangeCallback={(value) => {
                    handleFieldChange(field.name!, value);
                  }}
                />
              </FieldConstructor>
            );
          case "number":
            return (
              <FieldConstructor
                groupId={groupId}
                key={`${field.id}_${index + 1}`}
                field={field}
                index={index}
              >
                <InputTextAtom
                  field={{
                    ...field,
                    id: `${groupId}${field.id}_${field.name}_${index + 1}`,
                  }}
                  type={field.type}
                  disabled={false}
                  defaultValue={defaultNumberValue}
                  erroForm={field.important && errorForm?.fieldId === field.id}
                  onChangeCallback={(value) =>
                    handleFieldChange(field.name!, value)
                  }
                />
              </FieldConstructor>
            );
          case "radio":
            return (
              <FieldConstructor
                groupId={groupId}
                key={`${field.id}_${index + 1}`}
                field={field}
                index={index}
              >
                <InputRadioAtom
                  id={`${groupId}${field.id}_${field.name}_${index + 1}`}
                  name={field.name!}
                  disabled={false}
                  important={field.important}
                  defaultValue={defaultTextValue}
                  erroForm={field.important && errorForm?.fieldId === field.id}
                  options={field.options!}
                  onChangeCallback={(value) =>
                    handleFieldChange(field.name!, value)
                  }
                />
              </FieldConstructor>
            );
          case "check":
            return (
              <FieldConstructor
                groupId={groupId}
                key={`${field.id}_${index + 1}`}
                field={field}
                index={index}
              >
                <InputCheckBoxAtom
                  id={`${groupId}${field.id}_${field.name}_${index + 1}`}
                  name={field.name!}
                  disabled={false}
                  important={field.important}
                  defaultValue={defaultTextValue}
                  erroForm={field.important && errorForm?.fieldId === field.id}
                  options={field.options!}
                  onChangeCallback={(value) =>
                    handleFieldChange(field.name!, value)
                  }
                />
              </FieldConstructor>
            );
          case "date":
            return (
              <FieldConstructor
                groupId={groupId}
                key={`${field.id}_${index + 1}`}
                field={field}
                index={index}
              >
                <DateInputsAtom
                  id={`${groupId}${field.id}_${field.name}_${index + 1}`}
                  disabled={false}
                  defaultValue={
                    defaultTextValue.length! === 0
                      ? null
                      : parseDateToDayValue(defaultTextValue)
                  }
                  onChangeCallback={(value) =>
                    handleFieldChange(field.name!, parseDayValueToApi(value))
                  }
                />
              </FieldConstructor>
            );
          case "select":
            return (
              <FieldConstructor
                groupId={groupId}
                key={`${field.id}_${index + 1}`}
                field={field}
                index={index}
              >
                <SelectAtom
                  id={`${groupId}${field.id}_${field.name}_${index + 1}`}
                  name={field.name}
                  disabled={false}
                  important={field.important}
                  defaultValue={field.default}
                  erroForm={field.important && errorForm?.fieldId === field.id}
                  options={field.options!}
                  placeholder={field.placeholder}
                  onChangeCallback={(value) =>
                    handleFieldChange(field.name!, value)
                  }
                />
              </FieldConstructor>
            );
          case "textarea":
            return (
              <FieldConstructor
                groupId={groupId}
                key={`${field.id}_${index + 1}`}
                field={field}
                index={index}
              >
                <InputTextAtom
                  field={{
                    ...field,
                    id: `${groupId}${field.id}_${field.name}_${index + 1}`,
                  }}
                  type={"text"}
                  disabled={false}
                  defaultValue={defaultTextValue}
                  erroForm={field.important && errorForm?.fieldId === field.id}
                  onChangeCallback={(value) =>
                    handleFieldChange(field.name!, value)
                  }
                />
              </FieldConstructor>
            );
          case "email":
            return (
              <FieldConstructor
                groupId={groupId}
                key={`${field.id}_${index + 1}`}
                field={field}
                index={index}
              >
                <InputTextAtom
                  field={{
                    ...field,
                    id: `${groupId}${field.id}_${field.name}_${index + 1}`,
                  }}
                  type={field.type}
                  disabled={false}
                  defaultValue={defaultTextValue}
                  erroForm={field.important && errorForm?.fieldId === field.id}
                  onChangeCallback={(value) =>
                    handleFieldChange(field.name!, value)
                  }
                />
              </FieldConstructor>
            );
          case "phone":
            return (
              <FieldConstructor
                groupId={groupId}
                key={`${field.id}_${index + 1}`}
                field={field}
                index={index}
              >
                <InputTextAtom
                  field={{
                    ...field,
                    id: `${groupId}${field.id}_${field.name}_${index + 1}`,
                  }}
                  type={"tel"}
                  disabled={false}
                  defaultValue={defaultTextValue}
                  erroForm={field.important && errorForm?.fieldId === field.id}
                  onChangeCallback={(value) =>
                    handleFieldChange(field.name!, value)
                  }
                />
              </FieldConstructor>
            );
          case "password":
            return (
              <FieldConstructor
                groupId={groupId}
                key={`${field.id}_${index + 1}`}
                field={field}
                index={index}
              >
                <InputTextAtom
                  field={{
                    ...field,
                    id: `${groupId}${field.id}_${field.name}_${index + 1}`,
                  }}
                  type={field.type}
                  disabled={false}
                  defaultValue={defaultTextValue}
                  erroForm={field.important && errorForm?.fieldId === field.id}
                  onChangeCallback={(value) =>
                    handleFieldChange(field.name!, value)
                  }
                />
              </FieldConstructor>
            );
          default:
            return <></>;
        }
      })}
    </GridAtom>
  );
};
