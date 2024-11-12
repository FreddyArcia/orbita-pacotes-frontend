import addGroupFields from "@/components/molecules/form/lib/addGroupFields";
import formMain from "../data/formMain.json";
import { GroupName, handleNewData } from "./handleAddGroupFields";
import { SubGroupName } from "./handleAddSubGroupFields";
import { AddSubGroupData } from "@/components/molecules/form/type";

export type GroupQuantity = Record<GroupName, number>;
export type SubGroupQuantity = Record<SubGroupName, number>;

export const buildGroupsFields = async ({
  quantity,
  addSubGroupData,
}: {
  quantity: GroupQuantity;
  addSubGroupData?: Array<AddSubGroupData>;
}) => {
  try {
    const hotelsInfo = addGroupFields({
      groupsFields: formMain,
      quantity: quantity.housing,
      newData: handleNewData("housing"),
      title: "Informações de alojamento",
      subTitle: "Estadia",
      groupName: "hotel_info",
      isSmartGroup: true,
    });

    const guestsInfo = addGroupFields({
      groupsFields: hotelsInfo,
      quantity: quantity.gateway,
      newData: handleNewData("gateway"),
      title: "Passageiros",
      subTitle: "Passageiro",
      groupName: "gateway_info",
      isSmartGroup: true,
    });

    const filterFlightSubData = addSubGroupData?.filter((i) => i.groupName === "flight");
    const flightInfo = addGroupFields({
      groupsFields: guestsInfo,
      quantity: quantity.flight,
      newData: handleNewData("flight"),
      title: "Voos",
      subTitle: "Voo",
      groupName: "flight_info",
      isSmartGroup: true,
      addSubGroup: filterFlightSubData!
    });

    const servicesInfo = addGroupFields({
      groupsFields: flightInfo,
      quantity: quantity.service,
      newData: handleNewData("service"),
      title: "Serviços",
      subTitle: "Serviço",
      groupName: "service_info",
      isSmartGroup: true,
    });

    const cancellationTermsInfo = addGroupFields({
      groupsFields: servicesInfo,
      quantity: quantity.terms,
      newData: handleNewData("terms"),
      title: "Termos de cancelamento",
      subTitle: "Termo",
      groupName: "terms_Info",
      isSmartGroup: true,
    });
    return cancellationTermsInfo;
  } catch (error) {
    console.error(error);
    return null;
  }
};
