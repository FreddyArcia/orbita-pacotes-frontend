import { useParams } from "react-router-dom";
import { ContainerAtom, GridAtom, IconGoBack, TitleAtom } from "../../atoms";
import { FilesList } from "./components/filesList";
import { FormModule } from "@/components/molecules";
import formMain from "./data/formMain.json";
import formHousingInfo from "./data/formHousingInfo.json";
import formGatewayInfo from "./data/formGatewayInfo.json";
import formServiceInfo from "./data/formServiceInfo.json";
import formTermsInfo from "./data/formTermsInfo.json";
import { useEffect, useState } from "react";
import { GroupFields } from "@/components/molecules/form/type";
import addGroupFields from "@/components/molecules/form/lib/addGroupFields";

interface handleExtraGroupsFieçds {
  indexItem: number;
  groupName: string;
  action: string;
}

export const DigitizerDetailOrganism = () => {
  const { uuid: digitizer_uuid } = useParams();
  const [groupsFields, setGroupsFields] = useState<GroupFields[] | null>(null);

  useEffect(() => {
    console.log("[groupsFields]", groupsFields);
    if (!groupsFields) {
      handleExtraGroupsFields({});
    }
  }, [groupsFields]);

  const handleExtraGroupsFields =
    async ({}: Partial<handleExtraGroupsFieçds>) => {
      try {
        const hotelsInfo = addGroupFields({
          groupsFields: formMain,
          quantity: 2,
          newData: formHousingInfo,
          title: "Informações de alojamento",
          subTitle: "Estadia",
          groupName: "hotel_info",
        });

        const guestsInfo = addGroupFields({
          groupsFields: hotelsInfo,
          quantity: 3,
          newData: formGatewayInfo,
          title: "Passageiros",
          subTitle: "Passageiro",
          groupName: "gateway_info",
          isSmartGroup: true,
        });

        const servicesInfo = addGroupFields({
          groupsFields: guestsInfo,
          quantity: 5,
          newData: formServiceInfo,
          title: "Serviços",
          subTitle: "Serviço",
          groupName: "service_info",
          isSmartGroup: true,
        });

        const cancellationTermsInfo = addGroupFields({
          groupsFields: servicesInfo,
          quantity: 2,
          newData: formTermsInfo,
          title: "Termos de cancelamento",
          subTitle: "Termo",
          groupName: "terms_Info",
          isSmartGroup: true,
        });
        setGroupsFields(cancellationTermsInfo);
      } catch (error) {
        console.error(error);
      }
    };

  if (!digitizer_uuid || !groupsFields) {
    return;
  }

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <TitleAtom startIcon={<IconGoBack url="/digitizer" />} type="h1">
          Nova reserva
        </TitleAtom>
        <FilesList />
        <FormModule
          error={null}
          actionBtnLabel="Validar"
          actionBackBtnLabel="Apagar nova reserva"
          onCallBack={() => {}}
          onGoBackCallBack={() => {}}
          onChangeSmartGroup={(groupName, action, indexItem) => {
            handleExtraGroupsFields({ groupName, action, indexItem });
          }}
          groupsFields={groupsFields}
          info={<></>}
          additionalFields={<></>}
          externalApproval={false}
          loading={false}
        />
      </GridAtom>
    </ContainerAtom>
  );
};

export default DigitizerDetailOrganism;
