import { useAtom } from "jotai";
import {
  HotelSelectedType,
  hotelSelectedDataAtom,
} from "../../../../../store/hotelSelectedAtom";
import { navigateTo } from "../../../../../utils";
import { comparatorDataAtom } from "../../../../../store";
import { decoderPensionType } from "../../../comparatorGridResult/hooks";
import {
  ButtonAtom,
  GridAtom,
  HotelOperatorAndStarsAtom,
  RoomDistributionAndPensionAtom,
  TitleAtom,
} from "../../../../atoms";
import TestImag from "../../../../../assets/testResources/testImg.webp";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import { Distribution, OperatorDataItemType } from "../type";
import "./index.css";
import {
  useFilteredRooms,
  useNearestCancellationDate,
  useSecureUrl,
  useTotalPrice,
} from "../../hooks";

export const RenderCards = (dataToRender: OperatorDataItemType) => {
  const [, setHotelSelectedData] = useAtom(hotelSelectedDataAtom);

  const handleHotelSelected = (data: HotelSelectedType) => {
    if (data.operator.length > 0) {
      console.log('\n[handleHotelSelected]', data, '\n')

      setHotelSelectedData(data);
      localStorage.setItem("hotelSelectedData", JSON.stringify(data));

      navigateTo("/result/detail");
    }
  };

  const [comparatorData] = useAtom(comparatorDataAtom);

  const filteredRooms: Distribution[] = useFilteredRooms(dataToRender?.hotel);

  const futureCancellationDates = useNearestCancellationDate(filteredRooms);

  const totalPrice: number = useTotalPrice(filteredRooms);

  // creamos un nuevo objeto con los datos que usaremos en otros componentes
  const hotelSelectedData: HotelSelectedType = {
    operator: dataToRender.operator,
    search_result_id: dataToRender.id,
    hotel: {
      hotel_id: dataToRender.hotel.id,
      hotel_name: dataToRender.hotel.hotel_name,
      image: useSecureUrl(dataToRender.hotel.image),
      localization: dataToRender.hotel.localization,
      description: dataToRender.hotel.description,
      distributions: filteredRooms,
      fullDistributions: dataToRender?.hotel?.distributions,
      stars: dataToRender.hotel.stars,
      price: totalPrice,
    },
    pensao: decoderPensionType(filteredRooms[0].rooms[0].pension_type)
      .pensionTypeDecoded,
    checkinCheckout: comparatorData.checkinCheckout,
    cancellationDate: futureCancellationDates!,
  };

  return (
    <GridAtom direction="row" nameClass="opetarorCardResultMolecule">
      <GridAtom lg={2.8} md={2.7} sm={12} nameClass="referenceImage">
        <img
            src={
              dataToRender.hotel.image.length > 0
                ? dataToRender.hotel.image
                : TestImag
            }
            alt="IMG operator result"
          />
      </GridAtom>
      <GridAtom lg={6} md={5} sm={7} nameClass="dataContainer">
        <HotelOperatorAndStarsAtom
          useTag={true}
          tagLabel={dataToRender?.operator ?? "Operadora"}
          starsCuantity={dataToRender?.hotel?.stars ?? 0}
          title={dataToRender?.hotel?.hotel_name ?? "Nome do Hotel"}
        />
        <RoomDistributionAndPensionAtom data={filteredRooms} />
      </GridAtom>
      <GridAtom
        lg={2.8}
        md={3.7}
        sm={4}
        xs={12}
        nameClass="priceAndActionContainer"
      >
        <GridAtom direction="column" alignItems="flex-end" gap={1}>
          <GridAtom alignItems="flex-end" gap={0.4}>
            <TitleAtom type="h1" style={{ textAlign: "right" }}>
              {totalPrice.toFixed(2)} €
            </TitleAtom>
            <TitleAtom className="customTextTitle" type="span">
              <em>IVA incluído</em>
            </TitleAtom>
          </GridAtom>
          <TitleAtom className="customSubTitle" type="h3">
          {futureCancellationDates
              ? `Cancelamento até ${futureCancellationDates}`
              : "Não reembolsável"}
          </TitleAtom>
        </GridAtom>
        <GridAtom direction="column" nameClass="customContaiderCTA">
          <ButtonAtom
            style={{
              padding: "4px 32px 4px 16px",
            }}
            onClick={() => {
              handleHotelSelected(hotelSelectedData);
            }}
            endIcon={
              <ArrowForwardIosRoundedIcon
                style={{ color: "#ffffff", width: "15px" }}
              />
            }
          >
            Ver quarto
          </ButtonAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};

export default RenderCards;
