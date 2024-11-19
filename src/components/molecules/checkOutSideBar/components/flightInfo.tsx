import { GridAtom, TitleAtom } from "@/components/atoms";
import { useMemo } from "react";
import { PackageFlight } from "@/api/packages/type";
import { distributionsText } from "@/api/utils";
import { SvgIcon } from "@/assets/icons";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { uxDateFormat } from "@/utils";

export const FlightInfo = ({
  flight,
  type,
  row,
}: {
  flight: PackageFlight;
  type: "from" | "to";
  row?: boolean;
}) => {
  const [packData] = useAtom(packDataStore);
  
  const quantity = useMemo(() => {
    const availability = packData.package_search?.availability_request;
    if (!availability) {
      return 0;
    }
    return distributionsText(
      availability.distributions.length,
      [availability.distributions.reduce((sum, item) => sum + item.adults, 0)],
      [availability.distributions.reduce((sum, item) => sum + item.children, 0)]
    ).quantity;
  }, [packData.package_search?.availability_request]);

  const date = useMemo(() => {
    if (type === "from") {
      return flight.outbound_flight.flight_dates;
    }
    return flight.inbound_flight.flight_dates;
  }, [flight]);

  const icon = type === "from" ? SvgIcon.FlightIcon : SvgIcon.FlightBackIcon;
  return (
    <GridAtom
      key={flight.id}
      gap={2}
      style={{
        flex: row ? "1 0 40%" : "initial",
        minWidth: 250,
      }}
    >
      <GridAtom>
        <GridAtom
          direction="row"
          alignItems="center"
          justifyContent="space-between"
          gap={0}
          style={{
            backgroundColor: row ? "#fff" : "#F0FAFE",
            padding: "4px 16px",
            borderRadius: 8,
          }}
        >
          <GridAtom
            direction="row"
            alignItems="center"
            gap={2}
            style={{ width: "initial" }}
          >
            <GridAtom style={{ width: 30 }}>
              <img src={icon} alt="icon Flight" />
            </GridAtom>
            <TitleAtom type="h3">
              {uxDateFormat(date.take_off_data.flight_date, true)} -{" "}
              {uxDateFormat(date.landing_data.flight_date, true)}
            </TitleAtom>
          </GridAtom>
          <TitleAtom type="h3">Quantidade: {quantity}</TitleAtom>
        </GridAtom>
        <GridAtom direction="row" gap={2} p={2} style={{ flexFlow: "wrap" }}>
          <TitleAtom type="span">{date.take_off_data.flight_number}</TitleAtom>
          <TitleAtom type="span">
            {date.take_off_data.airport_code}-{date.landing_data.airport_code}
          </TitleAtom>
          <TitleAtom type="span">
            {date.take_off_data.time?.split(":")[0]}:
            {date.take_off_data.time?.split(":")[1]}-
            {date.landing_data.time?.split(":")[0]}:
            {date.landing_data.time?.split(":")[1]}
          </TitleAtom>
          {flight.outbound_flight.flight_class && type === "from" && (
            <TitleAtom type="span">
              Classe: {flight.outbound_flight.flight_class}
            </TitleAtom>
          )}{" "}
          {flight.inbound_flight.flight_class && type === "to" && (
            <TitleAtom type="span">
              Classe: {flight.inbound_flight.flight_class}
            </TitleAtom>
          )}
          {flight.outbound_flight.baggage_weight && type === "from" && (
            <TitleAtom type="span">
              Bagagem: {flight.outbound_flight.baggage_weight}
            </TitleAtom>
          )}
          {flight.inbound_flight.baggage_weight && type === "to" && (
            <TitleAtom type="span">
              Bagagem: {flight.inbound_flight.baggage_weight}
            </TitleAtom>
          )}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
