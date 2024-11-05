import { useParams } from "react-router-dom";
import { ContainerAtom, GridAtom, IconGoBack, TitleAtom } from "../../atoms";
import { FilesList } from "./components/filesList";
import { FormModule } from "@/components/molecules";
import { useEffect, useState } from "react";
import {
  GroupFields,
  OnChangeSmartGroupValue,
  PreDataType,
} from "@/components/molecules/form/type";
import { buildGroupsFields } from "./lib/buildGroupsFields";
import { handleAddGroupFields } from "./lib/handleAddGroupFields";
import { handleRemoveGroupFields } from "./lib/handleRemoveGroupFields";
import { groupingFormData } from "@/components/molecules/form/lib/transformData";

export const DigitizerDetailOrganism = () => {
  const { uuid: digitizer_uuid } = useParams();
  const [groupsFields, setGroupsFields] = useState<GroupFields[] | null>(null);

  useEffect(() => {
    // console.log("[newGroupFields]", groupsFields);
    if (!groupsFields) {
      const actionValue: OnChangeSmartGroupValue = {
        action: "init",
      };

      handleGroupsFields(actionValue);
    }
  }, [groupsFields]);

  const handleGroupsFields = async (value: OnChangeSmartGroupValue) => {
    try {
      switch (value.action) {
        case "init": {
          const quantity = { housing: 2, gateway: 3, service: 4, terms: 2 };
          const newGroupFields = await buildGroupsFields(quantity);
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
        case "remove":
          {
            if (value.fieldInfo && groupsFields) {
              const newGroupFields = await handleRemoveGroupFields({
                value: value,
                groupsFields: groupsFields,
              });
              setGroupsFields(newGroupFields);
            }
          }
          break;
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleOnCallBack = (data: PreDataType) => {
    const newObjData = {...data}
    console.log('[FORM DATA]' ,newObjData, groupingFormData(newObjData))
  }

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
          onCallBack={handleOnCallBack}
          onGoBackCallBack={() => {}}
          onChangeSmartGroup={handleGroupsFields}
          groupsFields={groupsFields}
          info={<></>}
          additionalFields={<></>}
          externalApproval={true}
          loading={false}
        />
      </GridAtom>
    </ContainerAtom>
  );
};

export default DigitizerDetailOrganism;
