import {
  ButtonAtom,
  ContainerAtom,
  GridAtom,
  IconGoBack,
  TitleAtom,
} from "@/components/atoms";
import { RenderDigitizerDetailProps } from "../type";
import { FormModule } from "@/components/molecules";
import { FilesList } from "./filesList";

export const RenderDigitizerDetail = ({
  parserResultData,
  filesData,
  loading,
  defaultFormData,
  deleteDialog,
  handleFormGroups,
  validateFieldsDialog,
}: RenderDigitizerDetailProps) => {
  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <TitleAtom startIcon={<IconGoBack url="/digitizer" />} type="h1">
          Nova reserva
        </TitleAtom>
        {filesData && <FilesList {...filesData} />}
        {defaultFormData && (
          <FormModule
            error={null}
            actionBtnLabel="Validar"
            onCallBack={validateFieldsDialog}
            externalAction={
              <ButtonAtom
                onClick={() =>
                  deleteDialog(
                    parserResultData?.parser_entries_request_uuid!,
                    filesData?.bucket_name!
                  )
                }
                className="linkStyle"
                style={{ color: "#D82F39" }}
              >
                Apagar nova reserva
              </ButtonAtom>
            }
            onChangeSmartGroup={handleFormGroups}
            groupsFields={defaultFormData}
            externalApproval={true}
            loading={loading}
          />
        )}
      </GridAtom>
    </ContainerAtom>
  );
};
export default RenderDigitizerDetail;
