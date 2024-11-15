import {
  DividingLineAtom,
  GridAtom,
  RowAtom,
  TitleAtom,
} from "@/components/atoms";
import { RenderGroupProps } from "../type";
import { FieldsConstructor } from "./fieldsConstructor";
import { useRenderGroup } from "../hook/useRenderGroup";
import { DeleteSection } from "./atoms/deleteSection";
import { AddSection } from "./atoms/addSection";

export const RenderGroup = ({
  indexGroup,
  groupFields,
  setPreData,
  onChangeSmartGroup,
  errorForm,
}: RenderGroupProps) => {
  const { title, subTitle, smartGroup } = groupFields;

  const { handleRemoveSmartGroup, seeTitle, fieldInfo } = useRenderGroup(
    groupFields,
    indexGroup
  );

  return (
    <GridAtom gap={5} className={groupFields.className ?? ""}>
      {seeTitle(groupFields) && indexGroup !== 0 && (
        <DividingLineAtom orientation="h" />
      )}
      <GridAtom gap={4}>
        {seeTitle(groupFields) && <TitleAtom type="h1">{title}</TitleAtom>}
        <GridAtom
          gap={2}
          style={
            groupFields.smartGroup?.isSmartGroup
              ? {
                  border: "1px solid #C1C7CA",
                  borderRadius: 16,
                  padding: 16,
                }
              : {}
          }
        >
          {subTitle?.length! > 0 && !smartGroup?.isEmpty && (
            <RowAtom xs={12} gap={2} alignItems="center">
              <TitleAtom type="h2">{subTitle}</TitleAtom>
              {onChangeSmartGroup && !!smartGroup?.isSmartGroup && (
                <DeleteSection
                  subTitle={groupFields.subTitle?.split(" ")[0]?.toLowerCase()}
                  onClick={() => {
                    handleRemoveSmartGroup(setPreData, onChangeSmartGroup);
                  }}
                />
              )}
            </RowAtom>
          )}

          <FieldsConstructor
            errorForm={errorForm!}
            fields={groupFields.fields}
            setPreData={setPreData}
            groupId={groupFields.smartGroup?.uuid ?? String(groupFields.id)}
            onChangeSmartSubGroup={(action, field) => {
              if (onChangeSmartGroup) {
                onChangeSmartGroup({
                  fieldInfo: { ...fieldInfo, subGroup: field },
                  action: action,
                  isSubGroup: true,
                });
              }
            }}
          />
        </GridAtom>
        {onChangeSmartGroup && !!smartGroup?.isSmartGroup && smartGroup?.isLastItem && (
          <AddSection
            subTitle={groupFields.subTitle?.split(" ")[0]!}
            onClick={() =>
              onChangeSmartGroup({
                fieldInfo: fieldInfo,
                action: "add",
              })
            }
          />
        )}
      </GridAtom>
    </GridAtom>
  );
};
