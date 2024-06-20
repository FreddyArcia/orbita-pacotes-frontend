import { InputCheckBoxAtom, GridAtom, TitleAtom } from "../../../atoms";
import ModeEditOutlineRoundedIcon from "@mui/icons-material/ModeEditOutlineRounded";
import "./style.css";
import { useContext } from "react";
import { CheckoutMainContext } from "../../../organisms/checkOut";
import { guestListInfo, holderInfo, taxInfo } from "./renderData";
import { decoderPaymentType } from "../../../../api/utils";

interface ConfirmationType {
  setActiveStep: any;
}

const ConfirmationMolecule = ({ setActiveStep }: ConfirmationType) => {
  const propsContext = useContext(CheckoutMainContext);
  return (
    <GridAtom gap={4} nameClass="confirmationModule">
      <GridAtom>
        <TitleAtom type="h1">Confirmação de Reserva</TitleAtom>
      </GridAtom>
      {propsContext?.formData?.holder &&
        holderInfo(propsContext?.formData?.holder, setActiveStep)}
      {propsContext?.formData?.have_tax_info &&
        taxInfo(propsContext?.formData?.tax_info ?? {}, setActiveStep)}
      {propsContext?.formData?.room_detail?.length! > 0 &&
        guestListInfo(propsContext?.formData?.room_detail ?? [], setActiveStep)}
      {propsContext?.formData?.payment_type && (
        <GridAtom xs={12} gap={2}>
          <GridAtom direction="row" alignItems="center">
            <TitleAtom type="h2">Informações de Pagamento</TitleAtom>
            <button
              onClick={() => {
                setActiveStep(1);
              }}
            >
              <ModeEditOutlineRoundedIcon className="iconTitle" />
            </button>
          </GridAtom>
          <GridAtom gap={1}>
            <TitleAtom type="h4">
              <strong>
                {decoderPaymentType(propsContext?.formData?.payment_type ?? "")}
              </strong>
            </TitleAtom>
          </GridAtom>
        </GridAtom>
      )}
      <GridAtom gap={1}>
        {/* <InputCheckBoxAtom
          checked={propsContext?.formData?.save_information}
          onChangeCallback={(e) => {
            propsContext?.upDateFormData({
              ...propsContext?.formData,
              save_information: e,
            });
          }}
          label="Guardar informações"
        /> */}
        <span style={{fontSize: 12}}>E-mail de confirmação de consentimento será enviada para cliente</span>
      </GridAtom>
    </GridAtom>
  );
};

export default ConfirmationMolecule;
