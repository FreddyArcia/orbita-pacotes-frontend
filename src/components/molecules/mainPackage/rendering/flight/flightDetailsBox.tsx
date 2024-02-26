import { FlightDetailsBottom, FlightDetailsBottomProps, FlightDetailsTop, FlightDetailsTopProps } from "..";
import { DividingLineAtom, GridAtom } from "../../../../atoms";

export interface FlightDetailsBoxProps {
  flight_dates: FlightDetailsTopProps;
  flight_data: FlightDetailsBottomProps;
}
export const FlightDetailsBox = ({
  flight_dates,
  flight_data,
}: FlightDetailsBoxProps) => {
  return (
    <GridAtom gap={1}>
      <FlightDetailsTop {...flight_dates}/>
      <DividingLineAtom orientation="h" style={{ background: "#4992B1" }} />
      <FlightDetailsBottom {...flight_data}/>
      <DividingLineAtom orientation="h" style={{ background: "#4992B1" }} />
    </GridAtom>
  );
};
