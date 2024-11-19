import { Text, View } from "@react-pdf/renderer";
import { styles } from "../../style";
import { FullPackageData, Hotels } from "@/api/packages/type";
import { useMemo } from "react";
import { distributionsText } from "@/api/utils";
import {
  BedIcon,
  CalendarIcon,
  CupIcon,
  LocationIcon,
  StarIcon,
  UserIcon,
} from "../icons";
import {
  renderPensionTypev2,
  transformDistributions,
} from "@/components/molecules/hotelInfo/lib";
import { uxDateFormat } from "@/utils";

export const HotelsInfo = (data?: FullPackageData) => {
  const packHotelsStays = useMemo(
    () => data?.package_hotel?.hotel_stays!,
    [data]
  );

  function renderStars(starsCuantity: number) {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <StarIcon key={i} color={i < starsCuantity ? "#E8C467" : "#cbd5db"} />
      );
    }
    return stars;
  }
  return (
    <View style={styles.section}>
      <View style={[styles.row, { marginBottom: 8 }]}>
        <View style={styles.columnW4}>
          <Text style={styles.sub_title_bold}>Informações de Alojamento</Text>
        </View>
      </View>

      {packHotelsStays?.map((stays) => {
        const hotelDetails: Hotels[] = stays.hotels;

        return (
          <View key={stays.id} style={styles.row}>
            {hotelDetails.map((hotel) => {
              return (
                <View key={hotel.id} style={{ gap: 8 }}>
                  {data?.package_search?.availability_request.provider && (
                    <View style={styles.row}>
                      <View>
                        <Text style={styles.tag}>
                          {data?.package_search?.availability_request.provider}
                        </Text>
                      </View>
                    </View>
                  )}

                  <View style={styles.row}>
                    <View>
                      <Text style={styles.text_bold}>{hotel.hotel_name}</Text>
                    </View>
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <View
                        style={{ flexDirection: "row", alignItems: "center" }}
                      >
                        {renderStars(Number(hotel.stars))}
                      </View>
                      {Number(hotel.stars) > 5 && (
                        <Text
                          style={{
                            fontSize: "12px",
                            position: "relative",
                            top: 2,
                            left: 3,
                          }}
                        >
                          (+{Number(hotel.stars) - 5})
                        </Text>
                      )}
                    </View>
                  </View>

                  {hotel.hotel_address.length > 0 && (
                    <View style={[styles.row, { marginBottom: 8 }]}>
                      <View>
                        <LocationIcon />
                      </View>
                      <View>
                        <Text style={styles.text}>{hotel.hotel_address}</Text>
                      </View>
                    </View>
                  )}

                  <View style={[styles.row, { marginBottom: 8 }]}>
                    <View>
                      <CalendarIcon />
                    </View>
                    <View>
                      <Text style={styles.text}>
                        {uxDateFormat(stays.check_in)} -{" "}
                        {uxDateFormat(stays.check_out)}
                      </Text>
                    </View>
                  </View>

                  <View style={[styles.row, { marginBottom: 8 }]}>
                    <View>
                      <CupIcon />
                    </View>
                    <View>
                      <Text style={styles.text}>
                        {renderPensionTypev2(hotel)}
                      </Text>
                    </View>
                  </View>

                  {data?.package_search && (
                    <View style={[styles.row, { marginBottom: 8 }]}>
                      <View>
                        <UserIcon />
                      </View>
                      <View>
                        <Text style={styles.text}>
                          {
                            distributionsText(
                              data.package_search.availability_request.distributions.length,
                              [
                                data.package_search.availability_request.distributions.reduce(
                                  (sum, item) => sum + item.adults,
                                  0
                                ),
                              ],
                              [
                                data.package_search.availability_request.distributions.reduce(
                                  (sum, item) => sum + item.children,
                                  0
                                ),
                              ]
                            ).text
                          }
                        </Text>
                      </View>
                    </View>
                  )}

                  <View style={[styles.row, { marginBottom: 8 }]}>
                    <View>
                      <BedIcon />
                    </View>
                    <View>
                      {transformDistributions(
                        hotel.distributions,
                        "room_type"
                      )?.map((item: string, index: number) => {
                        return (
                          <Text
                            style={styles.text}
                            key={`${item}_${index + 1}`}
                          >
                            {item}
                          </Text>
                        );
                      })}
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        );
      })}
    </View>
  );
};
