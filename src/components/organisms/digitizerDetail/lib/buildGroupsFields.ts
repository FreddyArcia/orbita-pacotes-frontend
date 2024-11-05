import addGroupFields from "@/components/molecules/form/lib/addGroupFields";
import formMain from "../data/formMain.json";
import formHousingInfo from "../data/formHousingInfo.json";
import formGatewayInfo from "../data/formGatewayInfo.json";
import formServiceInfo from "../data/formServiceInfo.json";
import formTermsInfo from "../data/formTermsInfo.json";

type QuantityKeys = "housing" | "gateway" | "service" | "terms";
type Quantity = Record<QuantityKeys, number>;

export const buildGroupsFields = async (quantity: Quantity) => {
  try {
    const hotelsInfo = addGroupFields({
      groupsFields: formMain,
      quantity: quantity.housing,
      newData: formHousingInfo,
      title: "Informações de alojamento",
      subTitle: "Estadia",
      groupName: "hotel_info",
      isSmartGroup: true,
    });

    const guestsInfo = addGroupFields({
      groupsFields: hotelsInfo,
      quantity: quantity.gateway,
      newData: formGatewayInfo,
      title: "Passageiros",
      subTitle: "Passageiro",
      groupName: "gateway_info",
      isSmartGroup: true,
    });

    const servicesInfo = addGroupFields({
      groupsFields: guestsInfo,
      quantity: quantity.service,
      newData: formServiceInfo,
      title: "Serviços",
      subTitle: "Serviço",
      groupName: "service_info",
      isSmartGroup: true,
    });

    const cancellationTermsInfo = addGroupFields({
      groupsFields: servicesInfo,
      quantity: quantity.terms,
      newData: formTermsInfo,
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
