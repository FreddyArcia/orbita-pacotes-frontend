import {
  FlightDetailsBottom,
  FlightDetailsBottomProps,
  FlightDetailsTop,
  FlightDetailsTopProps,
} from ".";
import { GridAtom } from "../../../../../../atoms";

export interface FlightDetailsBoxProps {
  flight_dates: FlightDetailsTopProps;
  flight_data: FlightDetailsBottomProps;
}
export const FlightDetailsBox = ({
  flight_dates,
  flight_data,
}: FlightDetailsBoxProps) => {
  return (
    <GridAtom gap={1} direction="row" alignItems="center">
      <GridAtom style={{ flex: 8 }}>
        <FlightDetailsTop {...flight_dates} />
      </GridAtom>
      <GridAtom style={{ flex: 4 }}>
        <FlightDetailsBottom {...flight_data} />
      </GridAtom>
    </GridAtom>
  );
};
