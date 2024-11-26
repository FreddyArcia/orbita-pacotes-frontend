import { FlightDetails } from "@/api/packages/type";

export const matchesFlightSchedule = (
  flightDetails: FlightDetails,
  minTime: string,
  maxTime: string,
  type: "from" | "to"
): boolean => {
  const flightData =
    type === "from"
      ? flightDetails.flight_dates.take_off_data.time
      : flightDetails.flight_dates.landing_data.time;

  return flightData >= minTime && flightData <= maxTime;
};
