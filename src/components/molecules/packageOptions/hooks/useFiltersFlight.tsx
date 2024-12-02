import { PackageFlight, FlightDetails, FlightInfo } from "@/api/packages/type";
import { matchFlight } from "../libs/matchFlight";
import { matchesFlightSchedule } from "../libs/matchesFlightSchedule";

export const useFiltersFlight = (
  setFilteredData: React.Dispatch<React.SetStateAction<PackageFlight[]>>,
  originalData: PackageFlight[]
) => {
  const filterByTerm = (
    term: string,
    keys: (keyof FlightInfo | keyof FlightDetails)[] // Claves que usaremos para el filtro
  ) => {
    setFilteredData(() => {
      if (!term.trim()) return originalData; // Si no hay término, devolvemos los datos originales

      const lowerCaseTerm = term.toLowerCase();

      const filteredFlights = originalData.filter((flight) => {
        const matchOutbound = matchFlight(
          flight.outbound_flight,
          lowerCaseTerm,
          keys
        );
        const matchInbound = matchFlight(
          flight.inbound_flight,
          lowerCaseTerm,
          keys
        );
        const matchMultiFlights = flight.multi_flight?.some((multiFlight) =>
          matchFlight(multiFlight, lowerCaseTerm, keys)
        );

        return matchOutbound || matchInbound || matchMultiFlights;
      });

      return filteredFlights.length > 0 ? filteredFlights : originalData;
    });
  };

  const filterBySchedule = (
    minTime: string,
    maxTime: string,
    type: "from" | "to"
  ) => {
    setFilteredData(() => {
      const filteredFlights = originalData.filter((flight) => {
        const matchesOutbound = matchesFlightSchedule(
          flight.outbound_flight,
          minTime,
          maxTime,
          type
        );
        const matchesInbound = matchesFlightSchedule(
          flight.inbound_flight,
          minTime,
          maxTime,
          type
        );

        return matchesOutbound || matchesInbound;
      });

      return filteredFlights.length > 0 ? filteredFlights : originalData;
    });
  };

  const filterByScales = (selectedScales: string[]) => {
    setFilteredData(() => {
      if (selectedScales.length === 0) return originalData; // Mostrar todos los vuelos si no hay filtros activos

      const filteredFlights = originalData.filter((flight) => {
        const outboundScales =
          flight.outbound_flight.flight_dates.scales?.length || 0;
        const inboundScales =
          flight.inbound_flight.flight_dates.scales?.length || 0;

        // Verificar si el vuelo coincide con alguna escala seleccionada
        return (
          selectedScales.includes(String(outboundScales)) ||
          selectedScales.includes(String(inboundScales))
        );
      });

      return filteredFlights.length > 0 ? filteredFlights : originalData;
    });
  };

  const filterByBaggage = (selectedBaggage: string[]) => {
    setFilteredData(() => {
      if (selectedBaggage.length === 0) return originalData; // Mostrar todos los vuelos si no hay filtros activos

      const filteredFlights = originalData.filter((flight) => {
        const outboundBaggage = flight.outbound_flight.baggage_weight;
        const inboundBaggage = flight.inbound_flight.baggage_weight;

        // Verificar si el baggage_weight coincide con alguna opción seleccionada
        return (
          selectedBaggage.includes(outboundBaggage) ||
          selectedBaggage.includes(inboundBaggage)
        );
      });

      return filteredFlights.length > 0 ? filteredFlights : originalData;
    });
  };

  return {
    filterByTerm,
    filterBySchedule,
    filterByScales,
    filterByBaggage,
  };
};
