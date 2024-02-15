import {
  GridAtom,
  TitleAtom,
  IconTextAtom,
  DividingLineAtom,
  HotelOperatorAndStarsAtom,
  RoomDistributionAndPensionAtom,
} from "../../atoms";
import pingIcon from "../../../assets/icons/pingIcon.svg";
import calendarIconV2 from "../../../assets/icons/calendarIconV2.svg";
import "./style.css";
import { useAtom } from "jotai";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../store/hotelSelectedAtom";
import { numberOfNights } from "../../../api/utils";

export const CheckOutSideBarMolecule = () => {
  const [hotelSelectedData] = useAtom<HotelSelectedType>(hotelSelectedDataAtom);

  return (
    <GridAtom nameClass="checkOutSideBarMolecule">
      <GridAtom gap={4}>
        <TitleAtom type={"h2"}>Informações de Alojamente</TitleAtom>
        <GridAtom gap={2}>
          {/* <img src={testLogo} alt="Test Img" className="imgSideBarMolecule"/> */}
          <HotelOperatorAndStarsAtom
            useTag={true}
            tagLabel={hotelSelectedData.operator}
            starsCuantity={hotelSelectedData.hotel.stars}
            title={hotelSelectedData.hotel.hotel_name}
          />
          <IconTextAtom
            icon={pingIcon}
            label={hotelSelectedData.hotel.localization}
          />
        </GridAtom>
        <DividingLineAtom orientation="h" />
        <GridAtom gap={2}>
          <TitleAtom type={"h2"}>Informações de Reserva</TitleAtom>
          <IconTextAtom
            icon={calendarIconV2}
            label={`${hotelSelectedData.checkinCheckout} (${numberOfNights(
              hotelSelectedData.checkinCheckout
            )} Noites)`}
          />
          <span className="cancelamentoDate">
            {hotelSelectedData.cancellationDate
              ? `Cancelamento até ${hotelSelectedData.cancellationDate}`
              : "Não reembolsável"}
          </span>
          <RoomDistributionAndPensionAtom
            data={hotelSelectedData.hotel.distributions}
            nameClass="noDestributionHVLess"
            showResume={true}
          />
        </GridAtom>
        <DividingLineAtom orientation="h" />
        <GridAtom gap={2}>
          <TitleAtom type={"h2"}>Resumo de Preço</TitleAtom>
          <GridAtom direction="row" alignItems="center">
            <GridAtom xs={6}>
              <TitleAtom type="h1">Total</TitleAtom>
              <TitleAtom type="span" style={{ color: "#78858C", fontSize: 16 }}>
                IVA incluido
              </TitleAtom>
            </GridAtom>
            <GridAtom
              xs={6}
              alignItems="flex-end"
              style={{ textAlign: "right" }}
            >
              <TitleAtom type="h1">
                {hotelSelectedData.hotel.price.toFixed(2)} €
              </TitleAtom>
            </GridAtom>
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default CheckOutSideBarMolecule;
