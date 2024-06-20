import { GridAtom, TitleAtom } from "@/components/atoms";
import { GroupFields } from "..";
import { FieldsConstructor } from ".";

export const GroupConstructor = ({
  groupsFields,
  setPreData,
}: {
  groupsFields: GroupFields[];
  setPreData: React.Dispatch<any>;
}) => {
  return (
    <GridAtom gap={6}>
      {groupsFields.map((groupFields: GroupFields, index: number) => {
        return (
          <GridAtom key={`${groupFields.id}_${index + 1}`} gap={2}>
            <GridAtom xs={12}>
              <TitleAtom type="h1">{groupFields.title}</TitleAtom>
            </GridAtom>
            {groupFields.subTitle && (
              <GridAtom xs={12}>
                <TitleAtom type="h2">{groupFields.subTitle}</TitleAtom>
              </GridAtom>
            )}
            <FieldsConstructor
              fields={groupFields.fields}
              setPreData={setPreData}
            />
          </GridAtom>
        );
      })}
    </GridAtom>
  );
};
