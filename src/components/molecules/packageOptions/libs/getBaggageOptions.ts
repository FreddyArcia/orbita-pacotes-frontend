import { PackageFlight } from "@/api/packages/type";

export const getBaggageOptions = (
  originalData: PackageFlight[]
): { option: string; value: string }[] => {
  const uniqueBaggage = new Set<string>();

  originalData.forEach((flight) => {
    if (flight.outbound_flight.baggage_weight) {
      uniqueBaggage.add(flight.outbound_flight.baggage_weight);
    }
    if (flight.inbound_flight.baggage_weight) {
      uniqueBaggage.add(flight.inbound_flight.baggage_weight);
    }
  });

  // Convertir los valores únicos en opciones para el UI
  return Array.from(uniqueBaggage)
    .sort() // Ordenar alfabéticamente o por peso
    .map((baggage) => ({
      option: baggage, // Texto mostrado en el UI
      value: baggage, // Valor interno para el filtro
    }));
};
