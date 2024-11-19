import { GridAtom, TitleAtom } from "@/components/atoms";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { useMemo } from "react";
import { HotelStays } from "@/api/packages/type";
import { HotelInfoMolecule } from "../../hotelInfo";

export const HotelInfo = ({hotelTitleStyle}:{hotelTitleStyle?: "transparent" | "tagBlue"}) => {
  const [packData] = useAtom(packDataStore);

  const packHotels = useMemo(() => {
    return {
      stays: packData?.package_hotel.hotel_stays,
      dist: packData?.package_search?.availability_request.distributions,
    };
  }, [packData]);

  return (
    <GridAtom gap={2}>
      <TitleAtom type={"h2"}>Informações de Alojamento</TitleAtom>
      {packHotels.stays?.map((stay: HotelStays, i: number) => {
        return (
          <GridAtom key={`${stay.id}_${i + 1}`} gap={2}>
            {stay.hotels.map((hotel, index) => {
              return (
                <HotelInfoMolecule
                  key={`${stay.id}_${hotel.id}_${index + 1}`}
                  hotel={hotel}
                  operator={packData?.package_search?.package_details.operator}
                  layout={{ hotelTitleStyle: hotelTitleStyle ?? "tagBlue" }}
                  date={{
                    check_in: stay.check_in,
                    check_out: stay.check_out,
                    nights:
                      packData?.package_search?.availability_request
                        .package_details.nights[0],
                  }}
                  dist={
                    packHotels.dist && {
                      small: true,
                      rooms: packHotels.dist.length,
                      adults: [
                        packHotels.dist.reduce((s, i) => s + i.adults, 0),
                      ],
                      childrens: [
                        packHotels.dist.reduce((s, i) => s + i.children, 0),
                      ],
                    }
                  }
                />
              );
            })}
          </GridAtom>
        );
      })}
    </GridAtom>
  );
};
