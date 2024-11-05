import {
  ButtonAtom,
  DividingLineAtom,
  GridAtom,
  RowAtom,
  TitleAtom,
} from "@/components/atoms";
import { FieldsConstructor } from ".";
import {
  ErrorFrormType,
  GroupFields,
  OnChangeSmartGroup,
  PreDataType,
  SmartGroupFieldInfo,
} from "../type";
import { Add } from "@mui/icons-material";
import ClearRoundedIcon from "@mui/icons-material/ClearRounded";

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
  const seeTitle = (groupFields: GroupFields) => {
    const { title, smartGroup } = groupFields;
    if (!title) return false;
    if (smartGroup) {
      const { isFirstItem, isSmartGroup } = smartGroup;
      if (isSmartGroup && !isFirstItem) return false;
    }
    return true;
  };
  const handleRemoveSmartGroup = (fieldInfo: SmartGroupFieldInfo) => {
    const group = fieldInfo.groupName.split("_")[0];
    const id = fieldInfo.ref_id.split("-")[2];
    const regex = new RegExp(`^${group}_.+_${id}$`);

    if (onChangeSmartGroup) {
      setPreData((prev) => {
        const newObj = { ...prev };
        Object.keys(newObj).forEach((key) => {
          if (regex.test(key)) {
            delete newObj[key];
          }
        });
        return newObj;
      });
      onChangeSmartGroup({
        fieldInfo: fieldInfo,
        action: "remove",
      });
    }
  };
  return (
    <GridAtom gap={6}>
      {groupsFields.map((groupFields: GroupFields, index: number) => {
        const { title, subTitle, smartGroup, groupName, id } = groupFields;
        const isOwnError = errorForm?.fieldId === groupFields.id;

        const splitGroupName = groupName?.split("_");
        splitGroupName?.pop();

        const fieldInfo = {
          ...smartGroup!,
          title: title!,
          subTitle: subTitle!,
          groupName: splitGroupName.join("_"),
          index: index,
          id: id,
        };

        return (
          <GridAtom
            key={smartGroup?.uuid ?? `${id}_${index + 1}`}
            gap={5}
            className={groupFields.className ?? ""}
          >
            {seeTitle(groupFields) && index !== 0 && (
              <DividingLineAtom orientation="h" />
            )}
            <GridAtom gap={4}>
              {seeTitle(groupFields) && (
                <GridAtom xs={12}>
                  <TitleAtom type="h1">{title}</TitleAtom>
                </GridAtom>
              )}
              {subTitle?.length! > 0 && !smartGroup?.isEmpty && (
                <RowAtom xs={12} gap={2} alignItems="center">
                  <TitleAtom type="h2">{subTitle}</TitleAtom>
                  {onChangeSmartGroup && !!smartGroup && (
                    <ButtonAtom
                      adVariant="linkStyle"
                      startIcon={
                        <ClearRoundedIcon style={{ color: "#A0A1A5" }} />
                      }
                      onClick={() => handleRemoveSmartGroup(fieldInfo)}
                      style={{
                        textDecoration: "none",
                        color: "#A0A1A5",
                      }}
                    >
                      Eliminar secção
                    </ButtonAtom>
                  )}
                </RowAtom>
              )}
              <FieldsConstructor
                errorForm={isOwnError ? errorForm : null}
                fields={groupFields.fields}
                setPreData={setPreData}
                groupId={groupFields.smartGroup?.uuid ?? String(groupFields.id)}
              />
            </GridAtom>
            {onChangeSmartGroup && !!smartGroup && smartGroup?.isLastItem && (
              <ButtonAtom
                adVariant="linkStyle"
                startIcon={<Add style={{ color: "var(--mainBtnColor)" }} />}
                onClick={() =>
                  onChangeSmartGroup({
                    fieldInfo: fieldInfo,
                    action: "add",
                  })
                }
                style={{
                  textDecoration: "none",
                  color: "var(--mainBtnColor)",
                }}
              >
                Adicionar {groupFields.subTitle?.split(" ")[0]}
              </ButtonAtom>
            )}
          </GridAtom>
        );
      })}
    </GridAtom>
  );
};
