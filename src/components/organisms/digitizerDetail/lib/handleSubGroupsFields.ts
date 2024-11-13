import {
  GroupFields,
  OnChangeSmartGroupValue,
} from "@/components/molecules/form/type";
import { handleAddSubGroupFields } from "./handleAddSubGroupFields";
import { handleRemoveSubGroupFields } from "./handleRemoveSubGroupFields";

export const handleSubGroupsFields = async ({
  value,
  groupsFields,
  setGroupsFields,
  setLoading,
}: {
  value: OnChangeSmartGroupValue;
  groupsFields: GroupFields[] | null;
  setGroupsFields: (value: React.SetStateAction<GroupFields[] | null>) => void;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  try {
    switch (value.action) {
      case "add": {
        if (value.fieldInfo && groupsFields) {
          const newGroupFields = await handleAddSubGroupFields({
            value: value,
            groupsFields: groupsFields,
          });
          setGroupsFields(newGroupFields);
        }
        break;
      }
      case "remove": {
        if (value.fieldInfo && groupsFields) {
          const newGroupFields = await handleRemoveSubGroupFields({
            value: value,
            groupsFields: groupsFields,
          });
          setGroupsFields(newGroupFields);
        }
        break;
      }
    }
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};
