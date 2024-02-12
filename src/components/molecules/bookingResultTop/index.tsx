import { navigateTo } from "../../../utils";
import { ButtonAtom, GridAtom, TitleAtom } from "../../atoms";
import mbMultibancoBigLogo from "../../../assets/icons/mbMultibancoGigLogo.svg";
import { useAtom } from "jotai";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../store/hotelSelectedAtom";
import { newReserveDataCollectedAtom } from "../../../store/reserveDataCollected";
import { DataFormType } from "../../organisms/checkOut/type";

export const ResultTopMolecule = () => {
  const [hotelSelectedData] = useAtom<HotelSelectedType>(hotelSelectedDataAtom);
  const [reserveDataCollected] = useAtom<DataFormType>(
    newReserveDataCollectedAtom
  );
  return (
    <GridAtom p={2} gap={5}>
      <GridAtom
        justifyContent="center"
        alignItems="center"
        style={{ flex: "none" }}
        gap={2}
      >
        <TitleAtom type="h1" style={{ fontSize: 32, textAlign: "center" }}>
          Reserva efetuada com sucesso!
        </TitleAtom>
        <ButtonAtom
          onClick={() => {
            navigateTo("/");
          }}
          style={{ fontSize: 20 }}
          variant="outlined"
          className="linkStyle"
        >
          Fazer nova perquisa
        </ButtonAtom>
      </GridAtom>
      {reserveDataCollected?.payment_type === 'mb_multibanco' && (
        <GridAtom
          justifyContent="center"
          alignItems="center"
          style={{ flex: "none" }}
          gap={3}
          direction="row"
        >
          <GridAtom style={{ flex: "0 0 70px", width: "70px" }}>
            <img src={mbMultibancoBigLogo} alt="MB Multibanco Big Logo" />
          </GridAtom>
          <GridAtom gap={2} style={{ flex: "0 0 190px", width: "190px" }}>
            <GridAtom direction="row" justifyContent="space-between">
              <TitleAtom type="h4">
                <strong>Entidade:</strong>
              </TitleAtom>
              <TitleAtom type="h4">---</TitleAtom>
            </GridAtom>
            <GridAtom direction="row" justifyContent="space-between">
              <TitleAtom type="h4">
                <strong>Referência:</strong>
              </TitleAtom>
              <TitleAtom type="h4">--- --- ---</TitleAtom>
            </GridAtom>
            <GridAtom direction="row" justifyContent="space-between">
              <TitleAtom type="h4">
                <strong>Valor:</strong>
              </TitleAtom>
              <TitleAtom type="h4">{hotelSelectedData?.hotel?.price.toFixed(2)} €</TitleAtom>
            </GridAtom>
          </GridAtom>
        </GridAtom>
      )}
    </GridAtom>
  );
};

export default ResultTopMolecule;
