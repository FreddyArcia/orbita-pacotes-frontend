import {
  GroupFields,
  OnChangeSmartGroupValue,
} from "@/components/molecules/form/type";

export const handleRemoveGroupFields = async ({
  value,
  groupsFields,
}: {
  value: OnChangeSmartGroupValue;
  groupsFields: GroupFields[];
}) => {
  if (!groupsFields) return groupsFields;
  if (!value.fieldInfo) return groupsFields;
  const { isFirstItem, isLastItem, id, groupName } = value.fieldInfo;

  const newGroup =
    isFirstItem && isLastItem
      ? groupsFields
      : groupsFields.filter((group) => group.id !== id);

  let newIndex = 0;
  const addMainItem = newGroup.map((group) => {
    if (!group.smartGroup) return group;

    const splitGroupName = group.groupName?.split("_");
    splitGroupName?.pop();

    const splitSubTitle = group.subTitle?.split(" ");
    splitSubTitle?.pop();

    if (splitGroupName.join("_") === groupName) {
      newIndex = newIndex + 1;

      if (isFirstItem && !isLastItem) {
        return {
          ...group,
          subTitle: `${splitSubTitle} ${newIndex}`,
          groupName: `${splitGroupName.join("_")}_${newIndex}`,
          smartGroup: {
            ...group.smartGroup,
            isFirstItem: group.id === id! + 1,
            ref_id: `smart-item-${newIndex}`,
          },
        };
      } else if (!isFirstItem && isLastItem) {
        if (group.id === id! - 1) {
          return {
            ...group,
            smartGroup: { ...group.smartGroup, isLastItem: true },
          };
        }
      } else if (isFirstItem && isLastItem) {
        return {
          ...group,
          fields: [],
          smartGroup: {
            ...group.smartGroup,
            isEmpty: true,
          },
        };
      } else {
        return {
          ...group,
          subTitle: `${splitSubTitle} ${newIndex}`,
          groupName: `${splitGroupName.join("_")}_${newIndex}`,
          smartGroup: {
            ...group.smartGroup,
            ref_id: `smart-item-${newIndex}`,
          },
        };
      }
    }
    return group;
  });

  for (let i = 0; i < addMainItem.length; i++) {
    addMainItem[i] = { ...addMainItem[i], id: i + 1 };
  }

  return addMainItem;
};
