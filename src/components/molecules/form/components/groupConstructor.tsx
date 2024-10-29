import {
  ButtonAtom,
  DividingLineAtom,
  GridAtom,
  TitleAtom,
} from "@/components/atoms";
import { FieldsConstructor } from ".";
import { ErrorFrormType, GroupFields } from "../type";
import { Add } from "@mui/icons-material";

export const GroupConstructor = ({
  errorForm,
  groupsFields,
  setPreData,
  onChangeSmartGroup,
}: {
  errorForm?: ErrorFrormType | null;
  groupsFields: GroupFields[];
  setPreData: React.Dispatch<any>;
  onChangeSmartGroup?: (
    groupName: string,
    action: string,
    indexItem: number
  ) => void;
}) => {
  return (
    <GridAtom gap={6}>
      {groupsFields.map((groupFields: GroupFields, index: number) => {
        const isOwnError = errorForm?.fieldId === groupFields.id;

        return (
          <GridAtom
            key={index + 1}
            gap={5}
            className={groupFields.className ?? ""}
          >
            {groupFields.title?.length! > 0 && index !== 0 && (
              <DividingLineAtom orientation="h" />
            )}
            <GridAtom key={`${groupFields.id}_${index + 1}`} gap={4}>
              {groupFields.title?.length! > 0 && (
                <GridAtom xs={12}>
                  <TitleAtom type="h1">{groupFields.title}</TitleAtom>
                </GridAtom>
              )}
              {groupFields.subTitle?.length! > 0 && (
                <GridAtom xs={12}>
                  <TitleAtom type="h2">{groupFields.subTitle}</TitleAtom>
                </GridAtom>
              )}
              <FieldsConstructor
                errorForm={isOwnError ? errorForm : null}
                fields={groupFields.fields}
                setPreData={setPreData}
              />
              {onChangeSmartGroup && groupFields.isSmartGroup && (
                <ButtonAtom
                  adVariant="linkStyle"
                  startIcon={<Add style={{ color: "var(--mainBtnColor)" }} />}
                  onClick={() =>
                    onChangeSmartGroup(groupFields.groupName, "add", 0)
                  }
                  style={{textDecoration: 'none', color: "var(--mainBtnColor)"}}
                >
                  Adicionar termo
                </ButtonAtom>
              )}
            </GridAtom>
          </GridAtom>
        );
      })}
    </GridAtom>
  );
};
