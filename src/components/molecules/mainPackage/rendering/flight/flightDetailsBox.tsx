import { FlightDates } from "@/api/packages/type";
import { FlightDetailsBottom, FlightDetailsTop } from "..";
import { DividingLineAtom, GridAtom } from "../../../../atoms";

export interface FlightDetailsBoxProps {
  id: number;
  price: number | string;
  currency: string;
  baggage_weight: string;
  flight_time: string;
  flight_class: string;
  kind_flight_fare: string;
  flight_dates: FlightDates;
  simple?: boolean;
}
export const FlightDetailsBox = ({
  id,
  price,
  currency,
  baggage_weight,
  flight_time,
  flight_class,
  kind_flight_fare,
  flight_dates,
  simple,
}: FlightDetailsBoxProps) => {
  const flight_data = {
    id,
    price,
    currency,
    baggage_weight,
    flight_time,
    flight_class,
    kind_flight_fare,
  };
  return (
    <GridAtom gap={1}>
      <FlightDetailsTop {...flight_dates} />

      <DividingLineAtom orientation="h" style={{ background: "#4992B1" }} />

      <FlightDetailsBottom {...flight_data} />
      {!simple && (
        <DividingLineAtom orientation="h" style={{ background: "#4992B1" }} />
      )}
    </GridAtom>
  );
};
