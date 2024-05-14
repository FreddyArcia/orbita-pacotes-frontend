import { convertDateFormat } from "@/api/utils";
import { GridAtom, TitleAtom } from "../../../../../../atoms";

export interface FlightDataProps {
  airlineName: string;
  time: string;
  day: string;
  flight_date: string;
  location: string;
  airport_code: string;
}

const FlightData = ({
  airlineName,
  time,
  flight_date,
  location,
  airport_code,
  day,
}: FlightDataProps) => {
  return (
    <GridAtom gap={1}>
      <TitleAtom type="h5" style={{ color: "#397189" }}>
        <strong> {airlineName} </strong>
      </TitleAtom>
      <GridAtom direction="row" alignItems="center" gap={0.6}>
        <GridAtom style={{ flex: 1, maxWidth: 45 }}>
          <TitleAtom type="h4">
            <strong>
              {time.split(":")[0]}:{time.split(":")[1]}
            </strong>
          </TitleAtom>
        </GridAtom>
        <GridAtom style={{ flex: 2, marginTop: 3 }}>
          <TitleAtom type="h5" style={{ fontSize: 12 }}>
            {day} {convertDateFormat(flight_date, true)}
          </TitleAtom>
        </GridAtom>
      </GridAtom>
      <TitleAtom type="h4">
        ({airport_code}) {location}
      </TitleAtom>
    </GridAtom>
  );
};
// type Scales = {
//   quantity: number;
//   waiting_time: string;
//   airport_code: string;
// };
export interface FlightDetailsTopProps {
  take_off_data: FlightDataProps;
  landing_data: FlightDataProps;
  // scales?: Scales[];
}
export const FlightDetailsTop = ({
  take_off_data,
  landing_data,
}: // scales,
FlightDetailsTopProps) => {
  return (
    <GridAtom
      direction="row"
      gap={2}
      alignItems="center"
      style={{ flexFlow: "wrap" }}
    >
      <GridAtom style={{ flex: 1.3, minWidth: 120 }}>
        <FlightData {...take_off_data} />
      </GridAtom>
      {/* {scales && (
        <GridAtom style={{ flex: 1 }} gap={1}>
          <TitleAtom type="h5" style={{ fontSize: 12, marginTop: 22 }}>
            {scales.quantity} escala
          </TitleAtom>
          <TitleAtom type="h5" style={{ fontSize: 12 }}>
            {scales.waiting_time} ({scales.airport_code})
          </TitleAtom>
        </GridAtom>
      )} */}
      <GridAtom style={{ flex: 1.3, minWidth: 120 }}>
        <FlightData {...landing_data} />
      </GridAtom>
    </GridAtom>
  );
};
