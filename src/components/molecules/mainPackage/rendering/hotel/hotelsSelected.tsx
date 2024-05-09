import {
  GridAtom,
  HotelOperatorAndStarsAtom,
  IconTextAtom,
} from "../../../../atoms";
import TestImg from "@/assets/testResources/testImg.webp";
import coffeeIcon from "@/assets/icons/coffeeCupIcon.svg";
import bedIcon from "@/assets/icons/bedIcon.svg";
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import { Distributions, HotelStays } from "@/api/packages/type";
import { decoderPensionType } from "@/api/utils";

export const HotelsSelected = ({ hotels }: HotelStays) => {
  const transformDistributions = (
    distributions: Distributions[],
    type: string
  ) => {
    if (type === "room_type") {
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
    }
    if (type === "pension_type") {
      const counts = distributions.reduce(
        (acc: any, { rooms }: Distributions) => {
          acc[rooms[0].pension_type] = (acc[rooms[0].pension_type] || 0) + 1;
          return acc;
        },
        {}
      );

      const result = Object.entries(counts).map(([type, count]) => {
        return `${count}x ${decoderPensionType(type)}`;
      });

      return result;
    }
  };

  const renderDistributions = () => {
    return transformDistributions(hotels[0].distributions, "room_type")?.map(
      (item: string, index: number) => {
        return (
          <span style={{ display: "block" }} key={`${item}_${index + 1}`}>
            {item}
          </span>
        );
      }
    );
  };
  const renderPensionType = () => {
    return transformDistributions(hotels[0].distributions, "pension_type")?.map(
      (item: string, index: number) => {
        return (
          <span style={{ display: "block" }} key={`${item}_${index + 1}`}>
            {item}
          </span>
        );
      }
    );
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
        {hotels[0].hotel_address.length > 0 && (
          <p style={{ fontSize: 14 }}>{hotels[0].hotel_address}</p>
        )}
      </GridAtom>
      <GridAtom gap={1}>
        {hotels[0].pension_type.length > 0 && (
          <IconTextAtom
            icon={coffeeIcon}
            labelNode={
              <span style={{ lineHeight: 1.4 }}>{renderPensionType()}</span>
            }
          />
        )}
        {hotels[0].hotel_state.length > 0 && (
          <IconTextAtom
            icon={<VerifiedRoundedIcon />}
            label={hotels[0].hotel_state}
          />
        )}

        <IconTextAtom
          icon={bedIcon}
          labelNode={
            <span style={{ lineHeight: 1.4 }}>{renderDistributions()}</span>
          }
        />
      </GridAtom>
    </GridAtom>
  );
};
