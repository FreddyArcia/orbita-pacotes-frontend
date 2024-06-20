import { GridAtom, IconTextAtom, TitleAtom, renderStars } from "@/components/atoms";
import { renderDistributions } from "../../mainPackage/rendering/hotel/lib/renderDistributions";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { useMemo } from "react";
import TagAtom from "@/components/atoms/tag";
import { HotelStays } from "@/api/packages/type";
import calendarIcon from "@/assets/icons/calendarIconV2.svg";
import coffeeIcon from "@/assets/icons/coffeeCupIcon.svg";
import userIcon from "@/assets/icons/userIcon.svg";
import bedIcon from "@/assets/icons/bedIcon.svg";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { renderPensionType } from "../../mainPackage/rendering/hotel/lib/renderPensionType";
import { handleLabelDistText } from "@/api/utils";

export const HotelInfo = () => {
    const [packData] = useAtom(packDataStore);
    const packHotelsStays = useMemo(
        () => packData?.package_hotel.hotel_stays,
        [packData]
      );
    return (
        <GridAtom gap={2}>
          <TitleAtom type={"h2"}>Informações de Alojamento</TitleAtom>
          <TagAtom>
            {packData?.package_search?.package_details.operator ?? "Operadora"}
          </TagAtom>
          {packHotelsStays?.map((stay: HotelStays, i: number) => {
            return (
              <GridAtom key={`${stay.id}_${i + 1}`} gap={2}>
                {stay.hotels.map((hotel, index) => {
                  return (
                    <GridAtom key={`${stay.id}_${hotel.id}_${index + 1}`} gap={2}>
                      <GridAtom
                        direction="row"
                        gap={1}
                        style={{
                          backgroundColor: "#F0FAFE",
                          padding: "4px 24px",
                          borderRadius: 8,
                        }}
                      >
                        <TitleAtom type="h3">
                          {hotel.hotel_name}{" "}
                          <span
                            style={{
                              position: 'relative',
                              top: -1,
                            }}
                          >
                            {renderStars(hotel.stars)}
                            {hotel.stars > 5 && (
                              <span
                                style={{
                                  fontSize: "12px",
                                  position: "relative",
                                  top: 2,
                                  left: 3,
                                }}
                              >
                                (+{hotel.stars - 5})
                              </span>
                            )}
                          </span>
                        </TitleAtom>
                      </GridAtom>
                      <GridAtom pl={3} gap={2}>
                        <IconTextAtom
                          icon={<LocationOnIcon />}
                          label={hotel.hotel_address}
                        />
                        <IconTextAtom
                          icon={calendarIcon}
                          label={`${stay.check_in} - ${stay.check_out} (${packData?.package_search?.availability_request.package_details.nights} Noites)`}
                        />
                        <IconTextAtom
                          icon={coffeeIcon}
                          labelNode={
                            <span style={{ lineHeight: 1.4 }}>
                              {renderPensionType(hotel)}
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
                                  ],
                                  true
                                )}
                              </span>
                            }
                          />
                        )}
                        <IconTextAtom
                          icon={bedIcon}
                          labelNode={
                            <span style={{ lineHeight: 1.4 }}>
                              {renderDistributions(hotel)}
                            </span>
                          }
                        />
                      </GridAtom>
                    </GridAtom>
                  );
                })}
              </GridAtom>
            );
          })}
        </GridAtom>
    )
}