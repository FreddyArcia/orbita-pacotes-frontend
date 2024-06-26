import {
  GridAtom,
  HotelOperatorAndStarsAtom,
  IconTextAtom,
  RoomDistributionAndPensionAtom,
  TitleAtom,
  DividingLineAtom,
} from "../../atoms";
import "./style.css";
import { useAtom } from "jotai";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../store/hotelSelectedAtom";
import { numberOfNights } from "../../../api/utils";
import { SvgIcon } from "@/assets/icons";

export const ResultBottomMolecule = () => {
  const [hotelSelectedData] = useAtom<HotelSelectedType>(hotelSelectedDataAtom);

  return (
    <GridAtom direction="row" nameClass="resultBottomMolecule">
      <GridAtom nameClass="boxOne" gap={1}>
        <HotelOperatorAndStarsAtom
          useTag={true}
          tagLabel={hotelSelectedData.operator}
          starsCuantity={hotelSelectedData.hotel.stars}
          title={hotelSelectedData.hotel.hotel_name}
        />
        <IconTextAtom
          icon={SvgIcon.pingIcon}
          label={hotelSelectedData.hotel.localization}
        />
      </GridAtom>

      <DividingLineAtom className="noMobile" />

      <GridAtom nameClass="boxTwo" gap={1}>
        <IconTextAtom
          icon={SvgIcon.calendarIconV2}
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

      <DividingLineAtom className="noTablet" />

      <GridAtom nameClass="boxThree">
        <GridAtom direction="row" alignItems="flex-start">
          <GridAtom xs={6}>
            <TitleAtom type="h2">Total</TitleAtom>
            <TitleAtom type="span" style={{ color: "#78858C", fontSize: 12 }}>
              IVA incluido
            </TitleAtom>
          </GridAtom>
          <GridAtom
            xs={6}
            alignItems="flex-end"
            style={{
              textAlign: "right",
              marginTop: "3px",
              fontStyle: "italic",
            }}
          >
            <TitleAtom type="h3" style={{ color: "#171F23" }}>
              {hotelSelectedData.hotel.price.toFixed(2)} €
            </TitleAtom>
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default ResultBottomMolecule;
