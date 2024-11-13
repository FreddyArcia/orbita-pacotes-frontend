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
        };

        let addSubGroupData = [
          {
            groupName: "flight",
            groupIndex: 0,
            subGroupsStructure: [
              {
                subGroupName: "flight_outbound_scale",
                quantity: 0,
                structureData: handleNewSubData("flight_outbound_scale"),
              },
              {
                subGroupName: "flight_inbound_scale",
                quantity: 0,
                structureData: handleNewSubData("flight_inbound_scale"),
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
                processed_json[`${groupName}_data`].forEach(
                  (flight, flightInx) => {
                    let inboundMaxNQ = 0;
                    let outboundMaxNQ = 0;

                    Object.keys(flight).forEach((flightKey) => {
                      if (flightKey.startsWith("inbound_scale")) {
                        const nQ = Number(flightKey.split("_")[2]);
                        if (nQ > inboundMaxNQ) inboundMaxNQ = nQ;
                      }
                      if (flightKey.startsWith("outbound_scale")) {
                        const nQ = Number(flightKey.split("_")[2]);
                        if (nQ > outboundMaxNQ) outboundMaxNQ = nQ;
                      }
                    });

                    let flightGroup = addSubGroupData.find(
                      (group) =>
                        group.groupName === "flight" &&
                        group.groupIndex === flightInx
                    );

                    if (flightGroup) {
                      flightGroup.subGroupsStructure.forEach((subGroup) => {
                        if (subGroup.subGroupName === "flight_outbound_scale") {
                          subGroup.quantity = outboundMaxNQ;
                        }
                        if (subGroup.subGroupName === "flight_inbound_scale") {
                          subGroup.quantity = inboundMaxNQ;
                        }
                      });
                    }
                  }
                );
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
