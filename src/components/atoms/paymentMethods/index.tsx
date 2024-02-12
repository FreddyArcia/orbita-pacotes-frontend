import GridAtom from "../grid";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import WatchLaterRoundedIcon from '@mui/icons-material/WatchLaterRounded';
import mbMultibancoLogo from '../../../assets/icons/mbMultibancoLogo.svg'
import mcWayLogo from '../../../assets/icons/mbWayLogo.svg'
import "./style.css";

type PaymentMethodsTagsAtomType = {
    radioSelected: string,
    setSadioSelected: any
}

export const PaymentMethodsTagsAtom = ({
    radioSelected,
    setSadioSelected
}:PaymentMethodsTagsAtomType) => {

  const handleChande = (e: any) => {
    setSadioSelected(e.target.value  as string);
  };
  return (
    <GridAtom
      nameClass="paymentMethodsTagsAtom"
      direction="row"
      justifyContent="flex-end"
      gap={4}
    >
      <GridAtom nameClass="itemPayment" style={{ flex: "none", width: "auto", display: 'none'}}>
        <input
          className="inputRadio"
          onChange={(e) => {
            handleChande(e);
          }}
          id="credit_card"
          type="radio"
          value={'credit_card'}
          name="PaymentMethodField"
          checked={radioSelected == 'credit_card'}
        />
        <label className="labelPayment" htmlFor="credit_card">
          <CreditCardIcon className="iconPayment"/>
          <span>Cartão</span>
        </label>
      </GridAtom>
      <GridAtom nameClass="itemPayment" style={{ flex: "none", width: "auto", display: 'none'}}>
        <input
          className="inputRadio"
          onChange={(e) => {
            handleChande(e);
          }}
          id="multiBanco"
          type="radio"
          value={'multiBanco'}
          name="PaymentMethodField"
          checked={radioSelected == 'multiBanco'}
        />
        <label className="labelPayment" htmlFor="multiBanco">
          <img src={mbMultibancoLogo} alt="MB Multibanco Logo" />
        </label>
      </GridAtom>
      <GridAtom nameClass="itemPayment" style={{ flex: "none", width: "auto", display: 'none'}}>
        <input
          className="inputRadio"
          onChange={(e) => {
            handleChande(e);
          }}
          id="bank_transfer"
          type="radio"
          value={'bank_transfer'}
          name="PaymentMethodField"
          checked={radioSelected == 'bank_transfer'}
        />
        <label className="labelPayment" htmlFor="bank_transfer">
          <AccountBalanceIcon className="iconPayment"/>
          <span>Transferência Bancária</span>
        </label>
      </GridAtom>
      <GridAtom nameClass="itemPayment" style={{ flex: "none", width: "auto", display: 'none'}}>
        <input
          className="inputRadio"
          onChange={(e) => {
            handleChande(e);
          }}
          id="mbWay"
          type="radio"
          value={'mbWay'}
          name="PaymentMethodField"
          checked={radioSelected == 'mbWay'}
        />
        <label className="labelPayment" htmlFor="mbWay">
          <img src={mcWayLogo} alt="MB Multibanco Logo" />
        </label>
      </GridAtom>
      <GridAtom nameClass="itemPayment" style={{ flex: "none", width: "auto" }}>
        <input
          className="inputRadio"
          onChange={(e) => {
            handleChande(e);
          }}
          id="pagar_depois"
          type="radio"
          value={'pagar_depois'}
          name="PaymentMethodField"
          checked={radioSelected == 'pagar_depois'}
        />
        <label className="labelPayment" htmlFor="pagar_depois">
          <WatchLaterRoundedIcon className="iconPayment"/>
          <span>Pagar Mais Tarde</span>
        </label>
      </GridAtom>
    </GridAtom>
  );
};
