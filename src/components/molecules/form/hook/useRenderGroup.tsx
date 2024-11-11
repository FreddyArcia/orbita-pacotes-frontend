import { GroupFields, OnChangeSmartGroup, PreDataType } from "../type";

export const useRenderGroup = (groupFields: GroupFields, index: number) => {
  const { title, subTitle, smartGroup, groupName, id } = groupFields;


  const splitGroupName = groupName?.split("_");
  splitGroupName?.pop();

  const fieldInfo = {
    ...smartGroup!,
    title: title!,
    subTitle: subTitle!,
    groupName: splitGroupName.join("_"),
    index: index,
    subGroup: null,
    id: id,
  };

  const seeTitle = (groupFields: GroupFields) => {
    const { title, smartGroup } = groupFields;
    if (!title) return false;
    if (smartGroup) {
      const { isFirstItem, isSmartGroup } = smartGroup;
      if (isSmartGroup && !isFirstItem) return false;
    }
    return true;
  };

  const handleRemoveSmartGroup = (
    setPreData: (value: React.SetStateAction<PreDataType>) => void,
    onChangeSmartGroup: OnChangeSmartGroup
  ) => {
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

  return { handleRemoveSmartGroup, seeTitle, fieldInfo };
};
