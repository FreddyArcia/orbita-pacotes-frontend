import {
  GridAtom,
  HotelOperatorAndStarsAtom,
  IconTextAtom,
} from "../../../../atoms";
import TestImg from "../../../../../assets/testResources/testImg.webp";
import coffeeIcon from "../../../../../assets/icons/coffeeCupIcon.svg";
import bedIcon from "../../../../../assets/icons/bedIcon.svg";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

type Distributions = {
  room_type: string;
};
export interface HotelsSelectedProps {
  image: string;
  hotel_name: string;
  hotel_state: string;
  hotel_description: string;
  distributions: Distributions[];
  operator_name: string;
  pension_type: string;
  stars: number;
}

export const HotelsSelected = ({
  image,
  hotel_name,
  hotel_state,
  hotel_description,
  distributions,
  operator_name,
  pension_type,
  stars,
}: HotelsSelectedProps) => {
  const transformDistributions = (distributions: Distributions[]) => {
    const counts = distributions.reduce(
      (acc: any, { room_type }: Distributions) => {
        acc[room_type] = (acc[room_type] || 0) + 1;
        return acc;
      },
      {}
    );

    const result = Object.entries(counts).map(([type, count]) => {
      return `${count}x ${type}`;
    });

    return result;
  };

  const transformedDistributions = transformDistributions(distributions);

  const renderDistributions = () => {
    return transformedDistributions.map((item: string, index: number) => {
      return (
        <span style={{ display: "block" }} key={`${item}_${index + 1}`}>
          {item}
        </span>
      );
    });
  };

  return (
    <GridAtom gap={2} nameClass="HotelStay">
      <GridAtom nameClass="ImgContent" style={{ marginTop: 16 }}>
        <img
          src={image.length > 0 ? image : TestImg}
          alt="IMG Operator Detail"
        />
      </GridAtom>
      <GridAtom gap={1}>
        <HotelOperatorAndStarsAtom
          useTag={true}
          tagLabel={operator_name}
          starsCuantity={stars}
          title={hotel_name}
        />
        {hotel_description.length > 0 && <p style={{fontSize: 14}}>{hotel_description}</p>}
      </GridAtom>
      <GridAtom gap={1}>
        {pension_type.length > 0 && (
          <IconTextAtom icon={coffeeIcon} label={pension_type} />
        )}
        {hotel_state.length > 0 && (
          <IconTextAtom icon={<CheckRoundedIcon />} label={hotel_state} />
        )}

        <IconTextAtom
          icon={bedIcon}
          labelNode={
            <div style={{ lineHeight: 1.4 }}>{renderDistributions()}</div>
          }
        />
      </GridAtom>
    </GridAtom>
  );
};
