import addOneGroupField from "@/components/molecules/form/lib/addOneGroupField";
import formHousingInfo from "../data/formHousingInfo.json";
import formGatewayInfo from "../data/formGatewayInfo.json";
import formServiceInfo from "../data/formServiceInfo.json";
import formTermsInfo from "../data/formTermsInfo.json";
import {
  GroupFields,
  OnChangeSmartGroupValue,
} from "@/components/molecules/form/type";

type GroupName = "hotel" | "gateway" | "service" | "terms";

const handleNewData = (groupName: GroupName) => {
  switch (groupName) {
    case "hotel": {
      return formHousingInfo;
    }
    case "gateway": {
      return formGatewayInfo;
    }
    case "service": {
      return formServiceInfo;
    }
    case "terms": {
      return formTermsInfo;
    }
  }
};

export const handleAddGroupFields = async ({
  value,
  groupsFields,
}: {
  value: OnChangeSmartGroupValue;
  groupsFields: GroupFields[];
}) => {
  try {
    if (!value.fieldInfo) return groupsFields;

    const { title, subTitle, groupName, id, ref_id } = value.fieldInfo;

    const newGroup = addOneGroupField({
      groupsFields: groupsFields,
      previousId: id,
      ref_id: ref_id,
      newData: handleNewData(groupName.split("_")[0] as GroupName),
      title: title,
      subTitle: subTitle.split(" ")[0],
      groupName: groupName,
      isSmartGroup: true,
      isEmpty: value.fieldInfo.isEmpty,
    });

    return newGroup;
  } catch (error) {
    console.error("[handleAddGroupFields] [error]", error);
    return groupsFields;
  }
};
