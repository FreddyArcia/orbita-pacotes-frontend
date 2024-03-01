import {
  GridAtom,
  HotelOperatorAndStarsAtom,
  IconTextAtom,
} from "../../../../atoms";
import TestImg from "../../../../../assets/testResources/testImg.webp";
import coffeeIcon from "../../../../../assets/icons/coffeeCupIcon.svg";
import bedIcon from "../../../../../assets/icons/bedIcon.svg";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

export type Rooms = {
  id: number | string
  room_type: string;
  pension_type: string;
  prices: number| string;
};

export interface Distributions {
  id: number | string;
  rooms: Rooms[];
}

export interface Hotels {
  id: number | string;
  image: string;
  hotel_name: string;
  hotel_state: string;
  hotel_address: string;
  hotel_description: string;
  distributions: Distributions[];
  operator_name: string;
  pension_type: string;
  stars: number;
}

export interface HotelStays {
  id: number | string;
  hotels: Hotels[];
}

export const HotelsSelected = ({
  hotels
}: HotelStays) => {
  const transformDistributions = (distributions: Distributions[]) => {
    const counts = distributions.reduce(
      (acc: any, { rooms }: Distributions) => {
        acc[rooms[0].room_type] = (acc[rooms[0].room_type] || 0) + 1;
        return acc;
      },
      {}
    );

    const result = Object.entries(counts).map(([type, count]) => {
      return `${count}x ${type}`;
    });

    return result;
  };

  const transformedDistributions = transformDistributions(hotels[0].distributions);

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
          src={hotels[0].image.length > 0 ? hotels[0].image : TestImg}
          alt="IMG Operator Detail"
        />
      </GridAtom>
      <GridAtom gap={1}>
        <HotelOperatorAndStarsAtom
          useTag={true}
          tagLabel={hotels[0].operator_name}
          starsCuantity={hotels[0].stars}
          title={hotels[0].hotel_name}
        />
        {hotels[0].hotel_description.length > 0 && (
          <p style={{ fontSize: 14 }}>{hotels[0].hotel_description}</p>
        )}
      </GridAtom>
      <GridAtom gap={1}>
        {hotels[0].pension_type.length > 0 && (
          <IconTextAtom icon={coffeeIcon} label={hotels[0].pension_type} />
        )}
        {hotels[0].hotel_state.length > 0 && (
          <IconTextAtom icon={<CheckRoundedIcon />} label={hotels[0].hotel_state} />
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
