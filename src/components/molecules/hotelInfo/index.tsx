import {
  GridAtom,
  HotelOperatorAndStarsAtom,
  IconTextAtom,
  LayoutHotelOperStars,
} from "@/components/atoms";
import { Hotels } from "@/api/packages/type";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { distributionsText } from "@/api/utils";
import { renderDistributions, renderPensionType } from "./lib";
import { SvgIcon } from "@/assets/icons";
import { useMemo } from "react";
import { uxDateFormat } from "@/utils";

export type LayoutHotelInfo = {
  hotelOperStars?: LayoutHotelOperStars;
  hotelTitleStyle?: "transparent" | "tagBlue";
};

export const HotelInfoMolecule = ({
  date,
  hotel,
  operator,
  layout,
  dist,
}: {
  date: { check_in: string; check_out: string; nights?: number };
  hotel: Hotels;
  operator?: string;
  layout?: LayoutHotelInfo;
  dist?: {
    rooms?: number;
    adults?: number[] | null;
    childrens?: number[] | null;
    small?: boolean;
  };
}) => {
  const hotelTitleStyle = useMemo(() => {
    if (layout?.hotelTitleStyle === "tagBlue") {
      return {
        backgroundColor: "#F0FAFE",
        padding: "4px 24px",
        borderRadius: 8,
        marginTop: 4,
      };
    } else {
      return {};
    }
  }, [layout?.hotelTitleStyle]);

  return (
    <GridAtom gap={2}>
      <HotelOperatorAndStarsAtom
        starsCuantity={hotel.stars ?? 0}
        useTag={!!operator}
        tagLabel={operator}
        title={hotel.hotel_name}
        layout={{ ...layout?.hotelOperStars }}
        style={{ ...hotelTitleStyle }}
      />
      <GridAtom pl={layout?.hotelTitleStyle === "tagBlue" ? 3 : 0} gap={2}>
        {hotel.hotel_address && (
          <IconTextAtom icon={<LocationOnIcon />} label={hotel.hotel_address} />
        )}
        <IconTextAtom
          icon={SvgIcon.calendarIconV2}
          labelNode={
            <span style={{ lineHeight: 1.4 }}>
              {uxDateFormat(date.check_in)} - {uxDateFormat(date.check_out)}{" "}
              {date.nights && `(${date.nights} Noites)`}
            </span>
          }
        />
        <IconTextAtom
          icon={SvgIcon.coffeeIcon}
          labelNode={
            <span style={{ lineHeight: 1.4 }}>{renderPensionType(hotel)}</span>
          }
        />
        {dist && (
          <IconTextAtom
            icon={SvgIcon.userIcon}
            labelNode={
              <span style={{ lineHeight: 1.4 }}>
                {
                  distributionsText(
                    dist.rooms,
                    dist.adults,
                    dist.childrens,
                    dist.small
                  ).text
                }
              </span>
            }
          />
        )}
        <IconTextAtom
          icon={SvgIcon.bedIcon}
          labelNode={
            <span style={{ lineHeight: 1.4 }}>
              {renderDistributions(hotel)}
            </span>
          }
        />
      </GridAtom>
    </GridAtom>
  );
};
