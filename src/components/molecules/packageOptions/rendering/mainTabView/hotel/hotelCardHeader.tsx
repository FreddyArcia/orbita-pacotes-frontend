import { Distributions, Hotels } from "@/api/packages/type";
import {
  ButtonAtom,
  GridAtom,
  HotelOperatorAndStarsAtom,
  ImgAtom,
  TitleAtom,
} from "@/components/atoms";
import TestImg from "@/assets/testResources/testImg.webp";
import { useMemo, useState } from "react";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import shortcutsPackData from "../../../utils/shortcutsPackData";
import { formatNumberWithCommas } from "@/utils";

export const HotelCardHeader = ({
  hotel,
  staysIndex,
}: {
  hotel: Hotels;
  hotelIndex: number;
  staysIndex: number;
}) => {
  const [packData] = useAtom(packDataStore);

  const { hotels_ST, hotelId_ST } = useMemo(() => {
    return shortcutsPackData(packData, staysIndex);
  }, [packData]);

  const [expandText, setExpandText] = useState<boolean>(false);

  const handleSetHotelPrice = (hotel: Hotels) => {
    let newHotelPrice: number = 0;
    let selectedHotelPrice: number = 0;

    hotel.distributions.forEach((dist: Distributions) => {
      const roomPrice = dist.rooms[0].price as number;
      newHotelPrice += roomPrice;
    });

    hotels_ST.distributions.forEach((dist: Distributions) => {
      const roomPrice = dist.rooms[0].price as number;
      selectedHotelPrice += roomPrice;
    });

    const newValue = newHotelPrice - selectedHotelPrice;

    return newValue >= 0
      ? `+${formatNumberWithCommas(Number(newValue.toFixed(2)))}`
      : `${formatNumberWithCommas(Number(newValue.toFixed(2)))}`;
  };

  return (
    <GridAtom
      className="HotelGrid_HeaderCard"
      direction="row"
      alignItems="stretch"
      style={{ flexFlow: "wrap" }}
    >
      <GridAtom
        direction="row"
        style={{ flex: 10, flexFlow: "wrap", minWidth: 220 }}
        p={3}
        p_xs={2}
        gap={5}
      >
        <GridAtom style={{ flex: 2, minWidth: 150, maxHeight: 170 }}>
          <ImgAtom
            url={
              hotel?.image && hotel?.image?.length! !== 0
                ? hotel.image
                : TestImg
            }
            alt="Hotel Img"
            width={251}
            height={168}
          />
        </GridAtom>
        <GridAtom gap={2} style={{ flex: 4 }}>
          <GridAtom gap={1}>
            <HotelOperatorAndStarsAtom
              useTag={false}
              starsCuantity={hotel.stars ?? 0}
              title={hotel.hotel_name}
              layout={{ starsInLineBreak: false }}
            />
            <p style={{ fontSize: 14 }}>{hotel.hotel_address}</p>
          </GridAtom>
          <p
            style={{
              fontSize: 16,
              maxHeight: expandText ? "initial" : 40,
              overflow: "hidden",
            }}
            className="ExpandText"
          >
            {hotel.hotel_description}
          </p>
          <ButtonAtom
            style={{ padding: 0, lineHeight: 1 }}
            className="linkStyle"
            onClick={() => {
              setExpandText(!expandText);
            }}
            variant="outlined"
          >
            {expandText ? "Ver menos" : "Ver mais"}
          </ButtonAtom>
        </GridAtom>
      </GridAtom>

      <GridAtom
        style={{
          flex: 1,
          minWidth: 130,
          background: hotelId_ST === hotel.id ? "#397189" : "#ffffff",
        }}
        p={2}
        alignItems="center"
        justifyContent="center"
      >
        <TitleAtom
          type="h2"
          style={{
            color: hotelId_ST === hotel.id ? "#ffffff" : "#171F23",
            fontWeight: 700,
          }}
        >
          {handleSetHotelPrice(hotelId_ST === hotel.id ? hotels_ST : hotel)} €
        </TitleAtom>
        {hotelId_ST === hotel.id && (
          <TitleAtom type="span" style={{ color: "#fff", fontSize: 14 }}>
            Selecionado
          </TitleAtom>
        )}
      </GridAtom>
    </GridAtom>
  );
};
