import { FlightDetails } from "@/api/packages/type";
import {
  FlightDetailsBottom,
  FlightDetailsTop,
} from ".";
import { GridAtom } from "../../../../../../atoms";

export interface FlightDetailsBoxProps {
  flight: FlightDetails
}
export const FlightDetailsBox = ({
  flight
}: FlightDetailsBoxProps) => {
  return (
    <GridAtom gap={4} direction="row" alignItems="center">
      <GridAtom style={{ flex: 8, minWidth: 120 }}>
        <FlightDetailsTop {...flight.flight_dates} />
      </GridAtom>
      <GridAtom style={{ flex: 4, minWidth: 120 }}>
        <FlightDetailsBottom {...flight} />
      </GridAtom>
    </GridAtom>
  );
};
