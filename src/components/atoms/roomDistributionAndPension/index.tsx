import {GridAtom, TitleAtom, IconTextAtom, DividingLineAtom} from "../";
import PersonIcon from "@mui/icons-material/Person";
import "./style.css";
import { decoderPensionType } from "../../../api/utils";
import { SvgIcon } from "@/assets/icons";

type RoomDistribution = {
  data?: Array<any>;
  showResume?: boolean;
  className?: string;
  styleType?: number;
};

type StyleType = {
  className?: string;
  data?: any;
}

const StyleOne = ({className, data}:StyleType) => {
  return (
    <GridAtom direction="row" gap={2} className={className}>
        {data ? data.map((item: any)=>{
          const substringToRemove = " - Tarifa Empaquetada";
          const cleanedString = item?.rooms[0]?.room_type?.replace(substringToRemove, "");
          return (
            <GridAtom key={item.id} className="columnRoomDistribution">
              <IconTextAtom icon={SvgIcon.bedIcon} label={cleanedString ?? ''} bold={true} />
              <GridAtom style={{ padding: "4px 0 0 26px" }} gap={0.3}>
                {item.number_of_adults > 0 && <span>{item.number_of_adults} Adultos</span>}
                {item.number_of_children > 0 && <span>{item.number_of_children} Crianças</span>}
              </GridAtom>
            </GridAtom>
          )
          }) : (<GridAtom className="columnRoomDistribution">
                  <IconTextAtom icon={SvgIcon.bedIcon} label={'Nome do Quarto'} bold={true} />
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

const StyleTow = ({className}:StyleType) => {
  return (
    <GridAtom direction="row" gap={2} className={`styleTow ${className}`}>
      <GridAtom className="columnRoomDistribution" gap={1}>
        <TitleAtom type="h3">
          Nome do Quarto
        </TitleAtom>
        <GridAtom gap={0.3}>
          <span>2 Adultos</span>
          <span>2 Crianças</span>
        </GridAtom>
      </GridAtom>
      <DividingLineAtom />
      <GridAtom className="columnRoomDistribution" gap={1}>
        <TitleAtom type="h3">
          Nome do Quarto
        </TitleAtom>
        <GridAtom>
          <span>1 Adultos</span>
        </GridAtom>
      </GridAtom>
      <DividingLineAtom />
      <GridAtom className="columnRoomDistribution" gap={1}>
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
  className,
  styleType,
}: RoomDistribution) => {

  const renderRoomDistribution = (styleType:number) => {
    if (styleType && styleType === 2){
      return <StyleTow className={className} data={data}/>;
    } else {
      return <StyleOne className={className} data={data}/>;
    }
  };

  let pensionType:string = data ? data[0].rooms[0].pension_type : ''

  return (
    <GridAtom gap={2}>
      {styleType != 2 && <IconTextAtom icon={SvgIcon.coffeeIcon} label={decoderPensionType(pensionType)} />}
      {showResume && (
        <IconTextAtom
          icon={<PersonIcon />}
          label={'Test'}
        />
      )}
      {renderRoomDistribution(styleType!)}
    </GridAtom>
  );
};

export default RoomDistributionAndPensionAtom;
