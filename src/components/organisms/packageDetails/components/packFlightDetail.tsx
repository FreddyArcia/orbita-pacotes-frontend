import { PackageFlight } from "@/api/packages/type";
import { convertDateFormat } from "@/api/utils";
import { CardAtom, GridAtom, TitleAtom } from "@/components/atoms";
import { packDataStore } from "@/store/packages/packDataAtom";
import { useAtom } from "jotai";
import { useMemo } from "react";
import FlightIcon from "@/assets/icons/flightIcon.svg";
import FlightBackIcon from "@/assets/icons/flightBackIcon.svg";

export const PackFlightDetail = () => {
  const [packData] = useAtom(packDataStore);

  const packFlightsStays = useMemo(() => packData?.package_flight, [packData]);
  return (
    <CardAtom>
      <GridAtom p={4} gap={4}>
        <TitleAtom type="h2">Voos</TitleAtom>
        <GridAtom justifyContent="space-between" direction="row" gap={2}>
          <GridAtom direction="row" style={{ flex: "initial", width: "auto" }}>
            <TitleAtom type="span" style={{ fontWeight: 600 }}>
              Descrição
            </TitleAtom>
          </GridAtom>
          <GridAtom
            direction="row"
            style={{ flex: "initial", width: "auto" }}
            gap={2}
          >
            <TitleAtom type="span" style={{ fontWeight: 600, width: 90 }}>
              Partida
            </TitleAtom>
            <TitleAtom type="span" style={{ fontWeight: 600, width: 90 }}>
              Chegada
            </TitleAtom>
            <TitleAtom
              type="span"
              style={{ fontWeight: 600, width: 90, textAlign: "center" }}
            >
              Situação
            </TitleAtom>
          </GridAtom>
        </GridAtom>
        <GridAtom gap={3}>
          {packFlightsStays?.map((flight: PackageFlight, index: number) => {
            const from = flight.outbound_flight.flight_dates;
            return (
              <GridAtom
                key={index + 1}
                justifyContent="space-between"
                alignItems="center"
                direction="row"
                gap={2}
              >
                <GridAtom
                  direction="row"
                  style={{ flex: "initial", width: "auto" }}
                  alignItems="center"
                  gap={2}
                >
                  <GridAtom style={{ flex: 1.6, width: 30 }}>
                    <img src={FlightIcon} alt="icon Flight" />
                  </GridAtom>
                  <TitleAtom type="span">
                    {from.take_off_data.flight_number}
                  </TitleAtom>
                  <TitleAtom type="span">
                    {from.take_off_data.airport_code}-
                    {from.landing_data.airport_code}
                  </TitleAtom>
                  <TitleAtom type="span">
                    {from.take_off_data.time.split(":")[0]}:
                    {from.take_off_data.time.split(":")[1]}-
                    {from.landing_data.time.split(":")[0]}:
                    {from.landing_data.time.split(":")[1]}
                  </TitleAtom>
                  {flight.outbound_flight.flight_class && (
                    <TitleAtom type="span">
                      Classe: {flight.outbound_flight.flight_class}
                    </TitleAtom>
                  )}
                  {flight.outbound_flight.baggage_weight && (
                    <TitleAtom type="span">
                      Bagagem: {flight.outbound_flight.baggage_weight}
                    </TitleAtom>
                  )}
                </GridAtom>
                <GridAtom
                  direction="row"
                  style={{ flex: "initial", width: "auto" }}
                  gap={2}
                >
                  <TitleAtom type="span" style={{ width: 90 }}>
                    {convertDateFormat(from.take_off_data.flight_date, true)}
                  </TitleAtom>
                  <TitleAtom type="span" style={{ width: 90 }}>
                    {convertDateFormat(from.landing_data.flight_date, true)}
                  </TitleAtom>
                  <TitleAtom
                    type="span"
                    style={{ width: 90, textAlign: "center" }}
                  >
                    OK
                  </TitleAtom>
                </GridAtom>
              </GridAtom>
            );
          })}
          {packFlightsStays?.map((flight: PackageFlight, index: number) => {
            const to = flight.inbound_flight.flight_dates;
            return (
              <GridAtom
                key={index + 1}
                justifyContent="space-between"
                alignItems="center"
                direction="row"
                gap={2}
              >
                <GridAtom
                  direction="row"
                  style={{ flex: "initial", width: "auto" }}
                  alignItems="center"
                  gap={2}
                >
                  <GridAtom style={{ flex: 1.6, width: 30 }}>
                    <img src={FlightBackIcon} alt="icon Flight" />
                  </GridAtom>
                  <TitleAtom type="span">
                    {to.take_off_data.flight_number}
                  </TitleAtom>
                  <TitleAtom type="span">
                    {to.take_off_data.airport_code}-
                    {to.landing_data.airport_code}
                  </TitleAtom>
                  <TitleAtom type="span">
                    {to.take_off_data.time.split(":")[0]}:
                    {to.take_off_data.time.split(":")[1]}-
                    {to.landing_data.time.split(":")[0]}:
                    {to.landing_data.time.split(":")[1]}
                  </TitleAtom>
                  {flight.inbound_flight.flight_class && (
                    <TitleAtom type="span">
                      Classe: {flight.inbound_flight.flight_class}
                    </TitleAtom>
                  )}
                  {flight.inbound_flight.baggage_weight && (
                    <TitleAtom type="span">
                      Bagagem: {flight.inbound_flight.baggage_weight}
                    </TitleAtom>
                  )}
                </GridAtom>
                <GridAtom
                  direction="row"
                  style={{ flex: "initial", width: "auto" }}
                  gap={2}
                >
                  <TitleAtom type="span" style={{ width: 90 }}>
                    {convertDateFormat(to.take_off_data.flight_date, true)}
                  </TitleAtom>
                  <TitleAtom type="span" style={{ width: 90 }}>
                    {convertDateFormat(to.landing_data.flight_date, true)}
                  </TitleAtom>
                  <TitleAtom
                    type="span"
                    style={{ width: 90, textAlign: "center" }}
                  >
                    OK
                  </TitleAtom>
                </GridAtom>
              </GridAtom>
            );
          })}
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};
