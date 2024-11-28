import { FlightDetails, PackageFlight } from "@/api/packages/type";
import { GridAtom, TitleAtom } from "@/components/atoms";
import { useMemo } from "react";
import { ScalaItem } from "./scalaItem";

export const AccordionBottom = ({
  flight,
  returnFlight,
}: {
  flight: PackageFlight;
  returnFlight?: boolean;
}) => {
  const flightDates = useMemo(() => {
    if (returnFlight) {
      return flight.inbound_flight;
    } else {
      return flight.outbound_flight;
    }
  }, [flight]);

  const handleData = (flightDates: FlightDetails) => {
    const landingData = flightDates.flight_dates.landing_data;
    const takeOffData = flightDates.flight_dates.take_off_data;
    const scales = flightDates.flight_dates.scales;

    return { landingData, takeOffData, scales };
  };

  const { landingData, takeOffData, scales } = handleData(flightDates);

  return (
    <GridAtom
      p={4}
      style={{ background: "#F6F6F6" }}
      direction="row"
      gap={2}
      justifyContent="space-between"
    >
      <GridAtom gap={1} style={{ flex: 2, minWidth: 100 }}>
        <TitleAtom
          type="h4"
          style={{
            background: "#fff",
            borderRadius: "5px",
            maxWidth: 426,
            width: "100%",
            padding: '4px 8px',
          }}
        >
          Origem
        </TitleAtom>
        <GridAtom gap={0.25} pl={1} pr={1}>
          <TitleAtom type="span">
            {takeOffData.location} ({takeOffData.airport_code})
          </TitleAtom>
          {takeOffData.flight_number && (
            <TitleAtom type="span">
              Nº do voo: {takeOffData.flight_number}
            </TitleAtom>
          )}
          <TitleAtom type="span">Classe: {flightDates.flight_class}</TitleAtom>
          {/* <TitleAtom type="span">Terminal 3</TitleAtom> */}
        </GridAtom>
      </GridAtom>

      {scales?.length! > 0 && (
        <GridAtom gap={1} style={{ flex: 4, minWidth: 300 }}>
          <TitleAtom
            type="h4"
            style={{
              background: "#fff",
              borderRadius: "5px",
              width: "100%",
              padding: '4px 8px',
            }}
          >
            Escalas
          </TitleAtom>
          <GridAtom gap={4}>
            {scales?.map((scala, inx) => {
              return <ScalaItem key={inx + 1} {...scala} />;
            })}
          </GridAtom>
        </GridAtom>
      )}

      <GridAtom gap={1} style={{ flex: 2, minWidth: 100 }}>
        <TitleAtom
          type="h4"
          style={{
            background: "#fff",
            borderRadius: "5px",
            maxWidth: 426,
            width: "100%",
            padding: '4px 8px',
          }}
        >
          Destino
        </TitleAtom>
        <GridAtom gap={0.25} pl={1} pr={1}>
          <TitleAtom type="span">
            {landingData.location} ({landingData.airport_code})
          </TitleAtom>
          {landingData.flight_number && (
            <TitleAtom type="span">
              Nº do voo: {landingData.flight_number}
            </TitleAtom>
          )}
          <TitleAtom type="span">Classe: {flightDates.flight_class}</TitleAtom>
          {/* <TitleAtom type="span">Terminal 3</TitleAtom> */}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
