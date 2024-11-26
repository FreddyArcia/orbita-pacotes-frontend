import { FlightDetails, FlightInfo } from "@/api/packages/type";

export const matchFlight = (
  flightDetails: FlightDetails,
  term: string,
  keys: (keyof FlightInfo | keyof FlightDetails)[]
): boolean => {
  const {
    flight_dates: { take_off_data, landing_data },
  } = flightDetails;

  return keys.some((key) => {
    if (
      key in take_off_data &&
      typeof take_off_data[key as keyof FlightInfo] === "string"
    ) {
      return (take_off_data[key as keyof FlightInfo] as string)
        .toLowerCase()
        .includes(term);
    }
    if (
      key in landing_data &&
      typeof landing_data[key as keyof FlightInfo] === "string"
    ) {
      return (landing_data[key as keyof FlightInfo] as string)
        .toLowerCase()
        .includes(term);
    }
    if (
      key in flightDetails &&
      typeof flightDetails[key as keyof FlightDetails] === "string"
    ) {
      return (flightDetails[key as keyof FlightDetails] as string)
        .toLowerCase()
        .includes(term);
    }
    return false;
  });
};
