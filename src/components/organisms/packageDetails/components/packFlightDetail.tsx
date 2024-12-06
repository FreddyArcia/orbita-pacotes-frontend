import { PackageFlight } from "@/api/packages/type";
import { distributionsText } from "@/api/utils";
import { SvgIcon } from "@/assets/icons";
import { CardAtom, GridAtom, TitleAtom } from "@/components/atoms";
import { packDataStore } from "@/store/packages/packDataAtom";
import { uxDateFormat } from "@/utils";
import { useAtom } from "jotai";
import { useMemo } from "react";

export const PackFlightDetail = () => {
  const [packData] = useAtom(packDataStore);

  const packFlightsStays = useMemo(() => packData?.package_flight, [packData]);

  const quantity = useMemo(() => {
    const availability = packData?.package_search?.availability_request;
    if (!availability) {
      return 0;
    }
    return distributionsText(
      availability.distributions.length,
      [availability.distributions.reduce((sum, item) => sum + item.adults, 0)],
      [availability.distributions.reduce((sum, item) => sum + item.children, 0)]
    ).quantity;
  }, [packData?.package_search?.availability_request]);

  return (
    <CardAtom>
      <GridAtom p={4} gap={4}>
        <TitleAtom type="h2">Voos</TitleAtom>
        <GridAtom gap={4} pb={1} style={{ overflow: "auto" }}>
          <GridAtom
            justifyContent="space-between"
            direction="row"
            gap={2}
            style={{ flexWrap: "nowrap" }}
          >
            <GridAtom
              direction="row"
              style={{ flex: "initial", width: "auto", minWidth: 320 }}
            >
              <TitleAtom type="span" style={{ fontWeight: 600 }}>
                Descrição
              </TitleAtom>
            </GridAtom>
            <GridAtom
              direction="row"
              style={{ flex: "initial", width: "auto", flexWrap: "nowrap" }}
              gap={2}
            >
              <TitleAtom type="span" style={{ fontWeight: 600, width: 90 }}>
                Quantidade
              </TitleAtom>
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
                  style={{ flexWrap: "nowrap" }}
                  gap={2}
                >
                  <GridAtom
                    direction="row"
                    style={{
                      flex: "initial",
                      width: "auto",
                      flexWrap: "nowrap",
                      minWidth: 320,
                    }}
                    alignItems="center"
                    gap={2}
                  >
                    <GridAtom style={{ flex: 1.6, width: 30, minWidth: 25 }}>
                      <img src={SvgIcon.FlightIcon} alt="icon Flight" />
                    </GridAtom>
                    <TitleAtom type="span">
                      {from.take_off_data.flight_number}
                    </TitleAtom>
                    <TitleAtom type="span">
                      {from.take_off_data.airport_code}-
                      {from.landing_data.airport_code}
                    </TitleAtom>
                    <TitleAtom type="span">
                      ---
                      {/* {from.take_off_data.time?.split(":")[0]}:
                      {from.take_off_data.time?.split(":")[1]}-
                      {from.landing_data.time?.split(":")[0]}:
                      {from.landing_data.time?.split(":")[1]} */}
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
                    style={{
                      flex: "initial",
                      width: "auto",
                      flexWrap: "nowrap",
                    }}
                    gap={2}
                  >
                    <TitleAtom
                      type="span"
                      style={{ width: 90, textAlign: "center" }}
                    >
                      {quantity}
                    </TitleAtom>

                    <TitleAtom type="span" style={{ width: 90 }}>
                      {uxDateFormat(from.take_off_data.flight_date, true)}
                    </TitleAtom>
                    <TitleAtom type="span" style={{ width: 90 }}>
                      {uxDateFormat(from.landing_data.flight_date, true)}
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
                  style={{ flexWrap: "nowrap" }}
                  gap={2}
                >
                  <GridAtom
                    direction="row"
                    style={{
                      flex: "initial",
                      width: "auto",
                      flexWrap: "nowrap",
                      minWidth: 320,
                    }}
                    alignItems="center"
                    gap={2}
                  >
                    <GridAtom style={{ flex: 1.6, width: 30, minWidth: 25 }}>
                      <img src={SvgIcon.FlightBackIcon} alt="icon Flight" />
                    </GridAtom>
                    <TitleAtom type="span">
                      {to.take_off_data.flight_number}
                    </TitleAtom>
                    <TitleAtom type="span">
                      {to.take_off_data.airport_code}-
                      {to.landing_data.airport_code}
                    </TitleAtom>
                    <TitleAtom type="span">
                      ---
                      {/* {to.take_off_data.time?.split(":")[0]}:
                      {to.take_off_data.time?.split(":")[1]}-
                      {to.landing_data.time?.split(":")[0]}:
                      {to.landing_data.time?.split(":")[1]} */}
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
                    style={{
                      flex: "initial",
                      width: "auto",
                      flexWrap: "nowrap",
                    }}
                    gap={2}
                  >
                    <TitleAtom
                      type="span"
                      style={{ width: 90, textAlign: "center" }}
                    >
                      {quantity}
                    </TitleAtom>
                    <TitleAtom type="span" style={{ width: 90 }}>
                      {uxDateFormat(to.take_off_data.flight_date, true)}
                    </TitleAtom>
                    <TitleAtom type="span" style={{ width: 90 }}>
                      {uxDateFormat(to.landing_data.flight_date, true)}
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
      </GridAtom>
    </CardAtom>
  );
};
