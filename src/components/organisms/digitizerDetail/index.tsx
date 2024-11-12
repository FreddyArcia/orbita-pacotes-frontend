import {
  ButtonAtom,
  CardAtom,
  ContainerAtom,
  GridAtom,
  IconGoBack,
  TextAtom,
  TitleAtom,
} from "../../atoms";
import { FilesList } from "./components/filesList";
import { FormModule } from "@/components/molecules";
import { useDigitizerDetail } from "./hooks/useDigitizerDetail";

export const DigitizerDetailOrganism = () => {
  const {
    filesData,
    loading,
    request_uuid,
    defaultFormData,
    deleteDialog,
    handleGroupsFields,
    validateFieldsDialog,
  } = useDigitizerDetail();

  if (!request_uuid || !defaultFormData) {
    return;
  }

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <TitleAtom startIcon={<IconGoBack url="/digitizer" />} type="h1">
          Nova reserva
        </TitleAtom>
        {filesData && <FilesList {...filesData} />}
        <FormModule
          error={null}
          actionBtnLabel="Validar"
          onCallBack={validateFieldsDialog}
          externalAction={
            <ButtonAtom
              onClick={() => deleteDialog()}
              className="linkStyle"
              style={{ color: "#D82F39" }}
            >
              Apagar nova reserva
            </ButtonAtom>
          }
          onChangeSmartGroup={handleGroupsFields}
          groupsFields={defaultFormData}
          externalApproval={true}
          info={
            <GridAtom gap={4}>
              <TitleAtom type="h1">Observações</TitleAtom>
              <CardAtom>
                <GridAtom p={2}>
                  <TextAtom>IMPORTANTE: Info...</TextAtom>
                </GridAtom>
              </CardAtom>
            </GridAtom>
          }
          loading={loading}
        />
      </GridAtom>
    </ContainerAtom>
  );
};

export default DigitizerDetailOrganism;
