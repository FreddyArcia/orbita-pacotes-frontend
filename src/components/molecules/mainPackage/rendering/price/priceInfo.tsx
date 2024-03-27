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
import { packDataStore } from "@/store/packages/packDataAtom";
import { formDataStore } from "@/store/packages/formDataAtom";
import { summarizeGuests } from "@/components/molecules/searchDetails/utils/summarizeGuests";

export const PriceInfo = () => {
  const [packData] = useAtom(packDataStore);
  const [formData] = useAtom(formDataStore);
  const guestNumber: number = formData?.distribution ? summarizeGuests(formData?.distribution, false) : 0;

  const handlePrice = () => {
    let priceHotel = 0;

    packData.package_hotel.hotel_stays.map((stay: HotelStays) => {
      stay.hotels.map((hotel: Hotels) => {
        hotel.distributions.map((distribution: Distributions) => {
          priceHotel += distribution.rooms[0].price;
        });
      });
    });

    let priceFligth = 0;

    packData.package_flight.map((flight: PackageFlight) => {
      priceFligth += flight.price;
    });

    let priceervices = 0;
    packData.package_services.map((service: PackageServices) => {
      priceervices += service.price;
    });

    return priceHotel + priceFligth + priceervices;
  };

  const price = useMemo(() => {
    console.log(
      "\n[[[[[packData]]]]]",
      packData,
      "\n[[[[[formData]]]]]",
      formData
    );
    return handlePrice();
  }, [packData]);

  return (
    <GridAtom gap={4}>
      <GridAtom gap={4}>
        <TitleAtom type="h2">Preço</TitleAtom>
        <GridAtom gap={2}>
          <TitleAtom type="span">
            {(price / guestNumber).toFixed(2)}
            € por pessoa
          </TitleAtom>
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
