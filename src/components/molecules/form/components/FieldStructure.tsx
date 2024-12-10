import useWindowSize from "@/hooks/useWindowSize";

import { FieldsStructure, OnChangeSmartSubGroup } from "../type";
import {
  DividingLineAtom,
  GridAtom,
  LabelAtom,
  RowAtom,
  TitleAtom,
} from "@/components/atoms";
import { AddSection } from "./atoms/addSection";
import { DeleteSection } from "./atoms/deleteSection";

interface FieldConstructorProps {
  onChangeSmartSubGroup: OnChangeSmartSubGroup;
  index: number;
  children?: React.ReactNode;
  field: Partial<FieldsStructure>;
  groupId: string;
}

const sizeWidth = (columnSize: number): string => {
  const percentage = (columnSize / 12) * 100;
  return `${percentage}%`;
};

export const FieldStructure = ({
  groupId,
  field,
  children,
  index,
  onChangeSmartSubGroup,
}: FieldConstructorProps) => {
  const { width } = useWindowSize();

  return (
    <>
      {field.subGroup && (
        <RowAtom
          pt={1}
          pb={1}
          gap={field.subGroup.isPossibleDelete ? 2 : 4}
          alignItems="center"
          style={{
            flexFlow: "wrap",
            flex: 1,
            minWidth: "100%",
          }}
        >
          {!field.subGroup.isPossibleAdd &&
            !field.subGroup.isPossibleDelete && (
              <DividingLineAtom
                style={{ flex: 12, minWidth: "100%" }}
                orientation="h"
              />
            )}
          {field.subGroup.label && (
            <TitleAtom type="h2" style={{ fontSize: 16, color: field.subGroup.isPossibleDelete ? '#171F23' : '' }}>
              {field.subGroup.label}
            </TitleAtom>
          )}
          {field.subGroup.isPossibleAdd && (
            <GridAtom style={{ flex: 1, minWidth: 110 }}>
              <AddSection
                subTitle={field.label}
                onClick={() => {
                  onChangeSmartSubGroup("add", field);
                }}
              />
            </GridAtom>
          )}

          {field.subGroup.isPossibleDelete && (
            <GridAtom
              style={{
                flex: 1,
                minWidth: 100,
              }}
            >
              <DeleteSection
                subTitle={field.subGroup.label?.split(' ')[0].toLowerCase()}
                onClick={() => onChangeSmartSubGroup("remove", field)}
              />
            </GridAtom>
          )}
        </RowAtom>
      )}
      {children && (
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
                ? `calc(${sizeWidth(field.columnSize!)} - 12px)`
                : width > 790
                ? `calc(${sizeWidth(field.columnSize! + 1)} - 10.5px)`
                : width > 500
                ? `calc(${sizeWidth(field.columnSize! + 3)} - 8px)`
                : `100%`,
          }}
        >
          {field.label && field.label.length !== 0 &&<LabelAtom
            htmlFor={`${groupId}${field.id}_${field.name}_${index + 1}`}
            important={field.important}
          >
            {field.label}
          </LabelAtom>}
          {children}
        </GridAtom>
      )}
    </>
  );
};
