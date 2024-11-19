import {
  GroupFields,
  OnChangeSmartGroupValue,
} from "@/components/molecules/form/type";
import { GroupQuantity, buildGroupsFields } from "./buildGroupsFields";
import { handleAddGroupFields } from "./handleAddGroupFields";
import { handleNewSubData } from "./handleAddSubGroupFields";
import { handleRemoveGroupFields } from "./handleRemoveGroupFields";
import { DigitizerDetailParser } from "@/api/packages/digitizers/type";

export const handleGroupsFields = async ({
  value,
  groupsFields,
  parserResultData,
  setGroupsFields,
  setLoading,
}: {
  value: OnChangeSmartGroupValue;
  groupsFields: GroupFields[] | null;
  parserResultData: DigitizerDetailParser | null;
  setGroupsFields: (value: React.SetStateAction<GroupFields[] | null>) => void;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  try {
    setLoading(true);
    switch (value.action) {
      case "init": {
        let quantity: GroupQuantity = {
          hotel: 0,
          flight: 0,
          guest: 0,
          service: 0,
          terms: 0,
          observations: 0,
        };

        let addSubGroupData = [
          {
            groupName: "flight",
            groupIndex: 0,
            subGroupsStructure: [
              {
                subGroupName: "flight_scale",
                quantity: 0,
                structureData: handleNewSubData("flight_scale"),
              },
            ],
          },
        ];

        if (parserResultData) {
          const { processed_json } = parserResultData;
          Object.keys(processed_json).forEach((groupKey) => {
            const groupName = groupKey.replace(
              "_data",
              ""
            ) as keyof GroupQuantity;

            if (groupName in quantity) {
              const intQuantity = processed_json[`${groupName}_data`]?.length!;
              quantity = { ...quantity, [groupName]: intQuantity };

              if (groupName === "flight") {
                processed_json[`${groupName}_data`].forEach((flight, flightInx) => {
                  let maxNQ = 0;
              
                  Object.keys(flight).forEach((flightKey) => {
                    if (flightKey.startsWith("scale")) {
                      const nQ = Number(flightKey.split("_")[1]);
                      if (nQ > maxNQ) maxNQ = nQ;
                    }
                  });
              
                  let flightGroup = addSubGroupData.find(
                    (group) => group.groupName === "flight" && group.groupIndex === flightInx
                  );
              
                  if (!flightGroup) {
                    // Asegúrate de añadir un nuevo grupo si no existe
                    addSubGroupData.push({
                      groupName: "flight",
                      groupIndex: flightInx,
                      subGroupsStructure: [
                        {
                          subGroupName: "flight_scale",
                          quantity: maxNQ,
                          structureData: handleNewSubData("flight_scale"),
                        },
                      ],
                    });
                  } else {
                    // Actualiza el subgrupo existente
                    flightGroup.subGroupsStructure.forEach((subGroup) => {
                      if (subGroup.subGroupName === "flight_scale") {
                        subGroup.quantity = maxNQ;
                      }
                    });
                  }
                });
              }
              
            }
          });
        }

        const newGroupFields = await buildGroupsFields({
          quantity,
          addSubGroupData,
        });
        if (newGroupFields) {
          setGroupsFields(newGroupFields);
        }
        break;
      }
      case "add": {
        if (value.fieldInfo && groupsFields) {
          const newGroupFields = await handleAddGroupFields({
            value: value,
            groupsFields: groupsFields,
          });
          setGroupsFields(newGroupFields);
        }
        break;
      }
      case "remove": {
        if (value.fieldInfo && groupsFields) {
          const newGroupFields = await handleRemoveGroupFields({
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
