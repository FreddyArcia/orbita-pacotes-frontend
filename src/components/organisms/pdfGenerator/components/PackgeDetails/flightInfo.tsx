import { useMemo } from "react";
import { Text, View } from "@react-pdf/renderer";
import { FullPackageData, PackageFlight } from "@/api/packages/type";
import { styles } from "../../style";
import { FlightBackIcon, FlightIcon } from "../icons";
import { uxDateFormat } from "@/utils";

export const FlightInfo = (data: FullPackageData) => {
  const packFlightsStays = useMemo(() => data.package_flight, [data]);

  return (
    <View style={styles.section}>
      <View style={[styles.row, { marginBottom: 8 }]}>
        <Text style={[styles.sub_title, styles.sub_title_bold]}>Voos</Text>
      </View>

      <View style={styles.row}>
        <View style={styles.columnW4}>
          <Text style={styles.text_bold}>Descrição</Text>
        </View>
        <View style={styles.columnW2}>
          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.text_bold}>Partida</Text>
            </View>
            <View style={styles.column}>
              <Text style={styles.text_bold}>Chegada</Text>
            </View>
            <View style={styles.column}>
              <Text style={[styles.text_bold, {textAlign: 'center'}]}>Situação</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={[styles.row]}>
        {packFlightsStays?.map((flight: PackageFlight, _index: number) => {
          const from = flight.outbound_flight.flight_dates;
          const to = flight.inbound_flight.flight_dates;

          return (
            <View style={styles.box} key={flight.id}>
              <View style={styles.row}>
                <View style={styles.columnW4}>
                  <View style={styles.row}>
                    <View>
                      <FlightIcon />
                    </View>
                    <View>
                      <Text style={styles.text}>
                        {from.take_off_data.flight_number}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.text}>
                        {from.take_off_data.airport_code}-
                        {from.landing_data.airport_code}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.text}>
                        {from.take_off_data.time?.split(":")[0]}:
                        {from.take_off_data.time?.split(":")[1]}-
                        {from.landing_data.time?.split(":")[0]}:
                        {from.landing_data.time?.split(":")[1]}
                      </Text>
                    </View>
                    {flight.inbound_flight.baggage_weight.length > 0 && (
                      <View style={styles.column}>
                        <Text style={styles.text}>
                          Bagagem: {flight.inbound_flight.baggage_weight}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>

                <View style={styles.columnW2}>
                  <View style={styles.row}>
                    <View style={styles.column}>
                      <Text style={styles.text}>
                        {uxDateFormat(
                          from.take_off_data.flight_date,
                          true
                        )}
                      </Text>
                    </View>
                    <View style={styles.column}>
                      <Text style={styles.text}>
                        {uxDateFormat(from.landing_data.flight_date, true)}
                      </Text>
                    </View>
                    <View style={styles.column}>
                      <Text style={[styles.text, {textAlign: 'center'}]}>OK</Text>
                    </View>
                  </View>
                </View>
              </View>

              <View style={styles.row}>
                <View style={styles.columnW4}>
                  <View style={styles.row}>
                    <View>
                      <FlightBackIcon />
                    </View>
                    <View>
                      <Text style={styles.text}>
                        {to.take_off_data.flight_number}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.text}>
                        {to.take_off_data.airport_code}-
                        {to.landing_data.airport_code}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.text}>
                        ---
                        {/* {to.take_off_data.time?.split(":")[0]}:
                        {to.take_off_data.time?.split(":")[1]}-
                        {to.landing_data.time?.split(":")[0]}:
                        {to.landing_data.time?.split(":")[1]} */}
                      </Text>
                    </View>
                    {flight.inbound_flight.baggage_weight.length > 0 && (
                      <View>
                        <Text style={styles.text}>
                          Bagagem: {flight.inbound_flight.baggage_weight}
                        </Text>
                      </View>
                    )}
                  </View>
                </View>
                <View style={styles.columnW2}>
                  <View style={styles.row}>
                    <View style={styles.column}>
                      <Text style={styles.text}>
                        {uxDateFormat(to.take_off_data.flight_date, true)}
                      </Text>
                    </View>
                    <View style={styles.column}>
                      <Text style={styles.text}>
                        {uxDateFormat(to.landing_data.flight_date, true)}
                      </Text>
                    </View>
                    <View style={styles.column}>
                      <Text style={[styles.text, {textAlign: 'center'}]}>OK</Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
};
