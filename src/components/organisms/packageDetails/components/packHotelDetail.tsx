import { HotelStays, Hotels } from "@/api/packages/type";
import {
  CardAtom,
  GridAtom,
  HotelOperatorAndStarsAtom,
  IconTextAtom,
  TitleAtom,
} from "@/components/atoms";
import { packDataStore } from "@/store/packages/packDataAtom";
import coffeeIcon from "@/assets/icons/coffeeCupIcon.svg";
import userIcon from "@/assets/icons/userIcon.svg";
import calendarIcon from "@/assets/icons/calendarIconV2.svg";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import bedIcon from "@/assets/icons/bedIcon.svg";
import { useAtom } from "jotai";
import { useMemo } from "react";
import { convertDateFormat, handleLabelDistText } from "@/api/utils";
import { renderDistributions } from "@/components/molecules/mainPackage/rendering/hotel/lib/renderDistributions";
import { renderPensionType } from "@/components/molecules/mainPackage/rendering/hotel/lib/renderPensionType";

export const PackHotelDetail = () => {
  const [packData] = useAtom(packDataStore);

  const packHotelsStays = useMemo(
    () => packData?.package_hotel.hotel_stays,
    [packData]
  );

  return (
    <CardAtom>
      <GridAtom p={4} gap={4}>
        <TitleAtom type="h2">Informações de Alojamento</TitleAtom>
        {packHotelsStays?.map((stays: HotelStays, index: number) => {
          const hotelDetails: Hotels = stays.hotels[0];
          return (
            <GridAtom gap={3} key={index + 1}>
              <HotelOperatorAndStarsAtom
                starsCuantity={hotelDetails.stars}
                useTag={index === 0}
                tagLabel={
                  packData?.package_search?.availability_request.provider
                }
                title={hotelDetails.hotel_name}
              />
              <GridAtom gap={2}>
                {hotelDetails.hotel_address && (
                  <IconTextAtom
                    icon={<LocationOnIcon />}
                    labelNode={
                      <span style={{ lineHeight: 1.4 }}>
                        {hotelDetails.hotel_address}
                      </span>
                    }
                  />
                )}
                <IconTextAtom
                  icon={calendarIcon}
                  labelNode={
                    <span style={{ lineHeight: 1.4 }}>
                      {convertDateFormat(stays.check_in)} -{" "}
                      {convertDateFormat(stays.check_out)}
                    </span>
                  }
                />
                <IconTextAtom
                  icon={coffeeIcon}
                  labelNode={
                    <span style={{ lineHeight: 1.4 }}>
                      {renderPensionType(hotelDetails)}
                    </span>
                  }
                />
                {packData?.package_search && (
                  <IconTextAtom
                    icon={userIcon}
                    labelNode={
                      <span style={{ lineHeight: 1.4 }}>
                        {handleLabelDistText(
                          packData?.package_search.distributions,
                          [
                            packData?.package_search.distributions.reduce(
                              (sum, item) => sum + item.adults,
                              0
                            ),
                          ],
                          [
                            packData?.package_search.distributions.reduce(
                              (sum, item) => sum + item.children,
                              0
                            ),
                          ]
                        )}
                      </span>
                    }
                  />
                )}
                <IconTextAtom
                  icon={bedIcon}
                  labelNode={
                    <span style={{ lineHeight: 1.4 }}>
                      {renderDistributions(hotelDetails)}
                    </span>
                  }
                />
              </GridAtom>
            </GridAtom>
          );
        })}
      </GridAtom>
    </CardAtom>
  );
};
