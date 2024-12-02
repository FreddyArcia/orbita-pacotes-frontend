import { Scales } from "@/api/packages/type";
import { GridAtom, RowAtom, TitleAtom } from "../../../../atoms";
import { uxDateFormat } from "@/utils";

interface FlightDataProps {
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
            {day} {uxDateFormat(flight_date, true)}
          </TitleAtom>
        </GridAtom>
      </GridAtom>
      <TitleAtom type="h4">
        ({airport_code}) {location}
      </TitleAtom>
    </GridAtom>
  );
};

interface FlightDetailsTopProps {
  take_off_data: FlightDataProps;
  landing_data: FlightDataProps;
  scales?: Array<Partial<Scales>>;
}
export const FlightDetailsTop = ({
  take_off_data,
  landing_data,
  scales,
}: FlightDetailsTopProps) => {
  return (
    <RowAtom gap={2} alignItems="center">
      <GridAtom style={{ flex: 2, minWidth: 125 }}>
        <FlightData {...take_off_data} />
      </GridAtom>
      {scales && scales.length > 0 && (
        <GridAtom style={{ flex: 1, minWidth: 60 }}>
          <TitleAtom type="h5" style={{ fontSize: 12 }}>
            {scales.length} escala{scales.length > 1 ? "s" : ""}
          </TitleAtom>
          {scales.map((scale: Partial<Scales>) => {
            return (
              <TitleAtom type="h5" style={{ fontSize: 12 }}>
                {scale.flight_time?.split(":")[0]}h{" "}
                {scale.flight_time?.split(":")[1]}min
              </TitleAtom>
            );
          })}
        </GridAtom>
      )}
      <GridAtom style={{ flex: 2, minWidth: 125 }}>
        <FlightData {...landing_data} />
      </GridAtom>
    </RowAtom>
  );
};
