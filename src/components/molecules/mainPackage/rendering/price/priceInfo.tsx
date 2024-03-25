import { useAtom } from "jotai";
import { ButtonAtom, GridAtom, TitleAtom } from "../../../../atoms";
import { useMemo } from "react";
import {
  Distributions,
  HotelStays,
  Hotels,
  PackageFlight,
  PackageServices,
} from "@/api/packages/type";
import { packDataStore } from "@/store/packDataAtom";

export const PriceInfo = () => {
  const [packData] = useAtom(packDataStore);
  const handlePrice = () => {
    let priceHotel = 0;

    packData.package_hotel.hotel_stays.map((stay: HotelStays) => {
      stay.hotels.map((hotel: Hotels) => {
        hotel.distributions.map((distribution: Distributions) => {
          priceHotel += distribution.rooms[0].prices;
        });
      });
    });

    let priceFligth = 0;

    packData.package_flight.map((flight: PackageFlight) => {
      priceFligth += flight.price;
    });

    let priceServices = 0;
    packData.package_services.map((service: PackageServices) => {
      priceServices += service.price;
    });

    return priceHotel + priceFligth + priceServices;
  };

  const price = useMemo(() => {
    console.log("[[[[[packData]]]]]", packData);
    return handlePrice();
  }, [packData]);

  return (
    <GridAtom gap={4}>
      <GridAtom gap={4}>
        <TitleAtom type="h2">Preço</TitleAtom>
        <GridAtom gap={2}>
          <TitleAtom type="span">{(price)}€ por pessoa</TitleAtom>
          <GridAtom>
            <TitleAtom type="h1" style={{ fontSize: 32 }}>
              {price.toFixed(2)}€
            </TitleAtom>
            <TitleAtom
              type="span"
              style={{
                fontSize: 12,
                fontStyle: "italic",
                color: "#78858C",
              }}
            >
              <em>IVA incluído</em>
            </TitleAtom>
            {price && (
              <TitleAtom
                type="span"
                style={{
                  fontSize: 12,
                  fontStyle: "italic",
                  color: "#78858C",
                }}
              >
                Suplementos Aéreos Incluídos
              </TitleAtom>
            )}
          </GridAtom>
        </GridAtom>
      </GridAtom>
      <ButtonAtom
        style={{ width: "100%" }}
        onClick={() => {
          console.log("\n[ Reservar ]\n", packData);
        }}
      >
        Reservar
      </ButtonAtom>
    </GridAtom>
  );
};
