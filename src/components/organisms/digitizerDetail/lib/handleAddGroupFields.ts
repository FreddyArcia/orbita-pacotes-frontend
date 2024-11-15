import addOneGroupField from "@/components/molecules/form/lib/addOneGroupField";
import formHousingInfo from "../data/formHousingInfo.json";
import formFlightInfo from "../data/formFlightInfo.json";
import formGatewayInfo from "../data/formGatewayInfo.json";
import formServiceInfo from "../data/formServiceInfo.json";
import formTermsInfo from "../data/formTermsInfo.json";
import formObservation from "../data/formObservation.json";
import {
  GroupFields,
  OnChangeSmartGroupValue,
} from "@/components/molecules/form/type";

export type GroupName = "hotel" | "guest"| "flight" | "service" | "terms" | 'observations';

export const handleNewData = (groupName: GroupName) => {
  switch (groupName) {
    case "hotel": {
      return formHousingInfo;
    }
    case "guest": {
      return formGatewayInfo;
    }
    case "flight": {
      return formFlightInfo;
    }
    case "service": {
      return formServiceInfo;
    }
    case "terms": {
      return formTermsInfo;
    }
    case 'observations': {
      return formObservation;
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
