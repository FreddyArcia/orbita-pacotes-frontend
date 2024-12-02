import { PackageFlight } from "@/api/packages/type";

export const getScaleOptions = (
  originalData: PackageFlight[]
): { option: string; value: string }[] => {
  const uniqueScales = new Set<number>();

  originalData.forEach((flight) => {
    const outboundScales =
      flight.outbound_flight.flight_dates.scales?.length || 0;
    const inboundScales =
      flight.inbound_flight.flight_dates.scales?.length || 0;

    uniqueScales.add(outboundScales);
    uniqueScales.add(inboundScales);
  });

  // Ordenar las opciones y generar el formato requerido
  return Array.from(uniqueScales)
    .sort((a, b) => a - b) // Ordenar de menor a mayor
    .map((scale) => ({
      option: `${scale} Escala${scale > 1 ? "s" : ""}`,
      value: String(scale),
    }));
};
