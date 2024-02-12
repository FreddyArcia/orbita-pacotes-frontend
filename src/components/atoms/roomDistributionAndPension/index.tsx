import {GridAtom, TitleAtom, IconTextAtom, DividingLineAtom} from "../";
import coffeeCupIcon from "../../../assets/icons/coffeeCupIcon.svg";
import bedIcon from "../../../assets/icons/bedIcon.svg";
import PersonIcon from "@mui/icons-material/Person";
import "./style.css";
import { useAtom } from "jotai";
import { comparatorDataAtom } from "../../../store";
import { decoderPensionType } from "../../molecules/comparatorGridResult/hooks";

type RoomDistribution = {
  data?: Array<any>;
  showResume?: boolean;
  nameClass?: string;
  styleType?: number;
};

type StyleType = {
  nameClass?: string;
  data?: any;
}

const StyleOne = ({nameClass, data}:StyleType) => {
  return (
    <GridAtom direction="row" gap={2} nameClass={nameClass}>
        {data ? data.map((item: any)=>{
          const substringToRemove = " - Tarifa Empaquetada";
          const cleanedString = item?.rooms[0]?.room_type?.replace(substringToRemove, "");
          return (
            <GridAtom key={item.id} nameClass="columnRoomDistribution">
              <IconTextAtom icon={bedIcon} label={cleanedString ?? ''} bold={true} />
              <GridAtom style={{ padding: "4px 0 0 26px" }} gap={0.3}>
                {item.number_of_adults > 0 && <span>{item.number_of_adults} Adultos</span>}
                {item.number_of_children > 0 && <span>{item.number_of_children} Crianças</span>}
              </GridAtom>
            </GridAtom>
          )
          }) : (<GridAtom nameClass="columnRoomDistribution">
                  <IconTextAtom icon={bedIcon} label={'Nome do Quarto'} bold={true} />
                  <GridAtom style={{ padding: "4px 0 0 26px" }} gap={0.3}>
                    <span>2 Adultos</span>
                    <span>2 Crianças</span>
                  </GridAtom>
                </GridAtom>
              )
        }
    </GridAtom>
  )
}

const StyleTow = ({nameClass, data}:StyleType) => {
  console.log('[StyleTow]', data)
  return (
    <GridAtom direction="row" gap={2} nameClass={`styleTow ${nameClass}`}>
      <GridAtom nameClass="columnRoomDistribution" gap={1}>
        <TitleAtom type="h3">
          Nome do Quarto
        </TitleAtom>
        <GridAtom gap={0.3}>
          <span>2 Adultos</span>
          <span>2 Crianças</span>
        </GridAtom>
      </GridAtom>
      <DividingLineAtom />
      <GridAtom nameClass="columnRoomDistribution" gap={1}>
        <TitleAtom type="h3">
          Nome do Quarto
        </TitleAtom>
        <GridAtom>
          <span>1 Adultos</span>
        </GridAtom>
      </GridAtom>
      <DividingLineAtom />
      <GridAtom nameClass="columnRoomDistribution" gap={1}>
        <TitleAtom type="h3">
          Nome do Quarto
        </TitleAtom>
        <GridAtom>
          <span>1 Adultos</span>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  )
}

export const RoomDistributionAndPensionAtom = ({
  data,
  showResume,
  nameClass,
  styleType,
}: RoomDistribution) => {

  const [comparatorData] = useAtom(comparatorDataAtom);

  //[RoomDistributionAndPensionAtom]  console.log('[RoomDistributionAndPensionAtom]', comparatorData, data)

  const renderRoomDistribution = (styleType:number) => {
    if (styleType && styleType === 2){
      return <StyleTow nameClass={nameClass} data={data}/>;
    } else {
      return <StyleOne nameClass={nameClass} data={data}/>;
    }
  };

  let pensionType:string = data ? data[0].rooms[0].pension_type : ''

  return (
    <GridAtom gap={2}>
      {styleType != 2 && <IconTextAtom icon={coffeeCupIcon} label={decoderPensionType(pensionType).pensionTypeDecoded} />}
      {showResume && (
        <IconTextAtom
          icon={PersonIcon}
          label={comparatorData.distribuicao}
        />
      )}
      {renderRoomDistribution(styleType!)}
    </GridAtom>
  );
};

export default RoomDistributionAndPensionAtom;
