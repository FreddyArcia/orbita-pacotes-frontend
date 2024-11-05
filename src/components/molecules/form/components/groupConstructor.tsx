import { GridAtom } from "@/components/atoms";
import {
  ErrorFrormType,
  GroupFields,
  OnChangeSmartGroup,
  PreDataType,
} from "../type";
import { RenderGroup } from "./renderGroup";

export const GroupConstructor = ({
  errorForm,
  groupsFields,
  setPreData,
  onChangeSmartGroup,
}: {
  errorForm?: ErrorFrormType | null;
  groupsFields: GroupFields[];
  setPreData: React.Dispatch<React.SetStateAction<PreDataType>>;
  onChangeSmartGroup?: OnChangeSmartGroup;
}) => {
  return (
    <GridAtom gap={6}>
      {groupsFields.map((groupFields: GroupFields, index: number) => {
        const { id, smartGroup } = groupFields;
        const isOwnError = errorForm?.fieldId === id;
        return (
          <RenderGroup
            key={smartGroup?.uuid ?? `${id}_${index + 1}`}
            indexGroup={index}
            groupFields={groupFields}
            setPreData={setPreData}
            onChangeSmartGroup={onChangeSmartGroup}
            errorForm={isOwnError ? errorForm : null}
          />
        );
      })}
    </GridAtom>
  );
};
