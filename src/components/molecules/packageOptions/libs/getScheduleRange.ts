import { PackageFlight } from "@/api/packages/type";

export const getScheduleRange = (
  originalData: PackageFlight[]
): { from: { min: string; max: string }; to: { min: string; max: string } } => {
  let fromMin = "23:59";
  let fromMax = "00:00";
  let toMin = "23:59";
  let toMax = "00:00";

  originalData.forEach((flight) => {
    const { take_off_data: takeOff, landing_data: landing } =
      flight.outbound_flight.flight_dates;

    if (takeOff.time) {
      fromMin = takeOff.time < fromMin ? takeOff.time : fromMin;
      fromMax = takeOff.time > fromMax ? takeOff.time : fromMax;
    }

    if (landing.time) {
      toMin = landing.time < toMin ? landing.time : toMin;
      toMax = landing.time > toMax ? landing.time : toMax;
    }

    if (flight.inbound_flight) {
      const { take_off_data: returnTakeOff, landing_data: returnLanding } =
        flight.inbound_flight.flight_dates;

      if (returnTakeOff.time) {
        fromMin = returnTakeOff.time < fromMin ? returnTakeOff.time : fromMin;
        fromMax = returnTakeOff.time > fromMax ? returnTakeOff.time : fromMax;
      }

      if (returnLanding.time) {
        toMin = returnLanding.time < toMin ? returnLanding.time : toMin;
        toMax = returnLanding.time > toMax ? returnLanding.time : toMax;
      }
    }
  });

  return {
    from: { min: fromMin, max: fromMax },
    to: { min: toMin, max: toMax },
  };
};
