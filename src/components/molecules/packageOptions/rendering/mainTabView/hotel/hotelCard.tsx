import {
  ButtonAtom,
  CardAtom,
  DividingLineAtom,
  GridAtom,
  HotelOperatorAndStarsAtom,
  ImgAtom,
  TitleAtom,
} from "../../../../../atoms";
import TestImg from "../../../../../../assets/testResources/testImg.webp";

import { useState, useEffect } from "react";
import {
  Distributions,
  HotelStays,
  Hotels,
} from "../../../../mainPackage/rendering";
import { HotelDistributions } from "./hotelDistributions";
import { useAtom } from "jotai";
import { packDataStore } from "../../../../../../store/packDataAtom";
import { FullPackageData } from "../bodyTabView";


export interface HotelCardProps {
  hotels: Hotels[];
  staysIndex: number;
  fullData: FullPackageData;
}

export const HotelCard = ({ hotels, staysIndex }: HotelCardProps) => {
  const [packData] = useAtom(packDataStore);

  const hotelStays_ST: HotelStays =
    packData.package_hotel.hotel_stays[staysIndex];
  const hotels_ST: Hotels = hotelStays_ST.hotels[0];
  const hotelId_ST: number = hotels_ST.id as number;

  const [expandText, setExpandText] = useState<boolean>(false);

  const [clearRooms, setClearRooms] = useState(false);

  const handleSetHotelPrice = (hotel: Hotels) => {
    let newHotelPrice: number = 0;
    hotel.distributions.forEach((dist: Distributions) => {
      const roomPrice = dist.rooms[0].prices as number;
      newHotelPrice += roomPrice;
    });
    return newHotelPrice;
  };

  useEffect(() => {
    setClearRooms(true);

    setTimeout(() => {
      setClearRooms(false);
    }, 1000);
  }, [hotelId_ST]);

  return (
    <GridAtom gap={4}>
      {hotels.map((hotel: Hotels, hotelIndex: number) => {
        return (
          <CardAtom key={hotel.id}>
            <GridAtom
              nameClass="HotelGrid_HeaderCard"
              direction="row"
              alignItems="stretch"
            >
              <GridAtom direction="row" style={{ flex: 5 }} p={3} gap={5}>
                <GridAtom style={{ flex: 2 }}>
                  <ImgAtom
                    url={hotel.image.length !== 0 ? hotel.image : TestImg}
                    alt="Hotel Img"
                    width={251}
                    height={168}
                  />
                </GridAtom>
                <GridAtom gap={2} style={{ flex: 4 }}>
                  <GridAtom gap={1}>
                    <HotelOperatorAndStarsAtom
                      useTag={false}
                      starsCuantity={5}
                      title={hotel.hotel_name}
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
                  maxWidth: 130,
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
                  {handleSetHotelPrice(
                    hotelId_ST === hotel.id ? hotels_ST : hotel
                  ).toFixed(2)}{" "}
                  €
                </TitleAtom>
                {hotelId_ST === hotel.id && (
                  <TitleAtom type="span" style={{ color: "#fff", fontSize: 14 }}>
                    Selecionado
                  </TitleAtom>
                )}
              </GridAtom>
            </GridAtom>

            <DividingLineAtom orientation="h" />

            {hotel.distributions.map(
              (distribution: Distributions, distIndex: number) => {
                return (
                  <GridAtom key={distribution.id}>
                    <HotelDistributions
                      distribution={distribution}
                      distIndex={distIndex}
                      hotels={hotels}
                      hotelIndex={hotelIndex}
                      hotelId={hotel.id as number}
                      staysIndex={staysIndex}
                      clearRooms={clearRooms}
                    />
                  </GridAtom>
                );
              }
            )}
          </CardAtom>
        );
      })}
    </GridAtom>
  );
};
