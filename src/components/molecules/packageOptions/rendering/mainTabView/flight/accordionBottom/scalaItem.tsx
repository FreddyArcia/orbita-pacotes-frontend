import { Scales } from "@/api/packages/type";
import {
  DividingLineAtom,
  GridAtom,
  IconTextAtom,
  TitleAtom,
} from "@/components/atoms";
import AccessTimeFilledOutlinedIcon from "@mui/icons-material/AccessTimeFilledOutlined";
import FlightClassRoundedIcon from "@mui/icons-material/FlightClassRounded";
import LuggageRoundedIcon from "@mui/icons-material/LuggageRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import { uxDateFormat } from "@/utils";

export const ScalaItem = (scale: Partial<Scales>) => {
    
  const {
    flight_dates,
    flight_class,
    baggage_weight,
    flight_time,
    kind_flight_fare,
  } = scale;

  const { take_off_data, landing_data } = flight_dates!;
  const splitTakeOffTime = take_off_data.time.split(":");
  splitTakeOffTime.pop();
  const splitLandingDataTime = landing_data.time.split(":");
  splitLandingDataTime.pop();


  return (
    <GridAtom>
      <GridAtom direction="row">
        <GridAtom gap={1} style={{ flex: 1 }} p={1}>
          <TitleAtom
            type="span"
            style={{ background: "#EDEDEE", width: "100%", padding: 2 }}
          >
            Saída
          </TitleAtom>
          <GridAtom gap={0.75}>
            <GridAtom direction="row" alignItems="center">
              <GridAtom style={{ flex: 1, maxWidth: 50 }}>
                <TitleAtom type="span">
                  <strong> {splitTakeOffTime.join(":")}</strong>
                </TitleAtom>
              </GridAtom>
              <GridAtom
                direction="row"
                style={{ flex: 1, marginTop: 2 }}
                gap={0.25}
              >
                <TitleAtom type="span" style={{ fontSize: 12 }}>
                  {take_off_data.day}
                </TitleAtom>
                <TitleAtom type="span" style={{ fontSize: 12 }}>
                  {uxDateFormat(take_off_data.flight_date, true)}
                </TitleAtom>
              </GridAtom>
            </GridAtom>
            <GridAtom gap={0.5}>
              <TitleAtom type="span" style={{ fontSize: 12 }}>
                ({take_off_data.airport_code}) {take_off_data.airlineName}
              </TitleAtom>
              <TitleAtom type="span" style={{ fontSize: 12 }}>
                {take_off_data.location}
              </TitleAtom>
            </GridAtom>
          </GridAtom>
        </GridAtom>

        <GridAtom gap={1} style={{ flex: 1 }} p={1}>
          <TitleAtom
            type="span"
            style={{ background: "#EDEDEE", width: "100%", padding: 2 }}
          >
            Chegada
          </TitleAtom>
          <GridAtom gap={0.75}>
            <GridAtom direction="row" alignItems="center">
              <GridAtom style={{ flex: 1, maxWidth: 50 }}>
                <TitleAtom type="span">
                  <strong> {splitLandingDataTime.join(":")}</strong>
                </TitleAtom>
              </GridAtom>
              <GridAtom
                direction="row"
                style={{ flex: 1, marginTop: 2 }}
                gap={0.25}
              >
                <TitleAtom type="span" style={{ fontSize: 12 }}>
                  {landing_data.day}
                </TitleAtom>
                <TitleAtom type="span" style={{ fontSize: 12 }}>
                  {uxDateFormat(landing_data.flight_date, true)}
                </TitleAtom>
              </GridAtom>
            </GridAtom>
            <GridAtom gap={0.25}>
              <TitleAtom type="span" style={{ fontSize: 12 }}>
                ({landing_data.airport_code}) {landing_data.airlineName}
              </TitleAtom>
              <TitleAtom type="span" style={{ fontSize: 12 }}>
                {landing_data.location}
              </TitleAtom>
            </GridAtom>
          </GridAtom>
        </GridAtom>
      </GridAtom>

      <DividingLineAtom
        orientation="h"
        style={{ background: "#397189", height: 1 }}
      />
      <GridAtom direction="row" gap={1} alignItems="stretch" p={1}>
        <GridAtom gap={1} style={{ flex: 1, width: "100%" }}>
          <TitleAtom type="span" style={{ fontSize: 12 }}>
            {landing_data.airlineName}
          </TitleAtom>
        </GridAtom>

        <DividingLineAtom />

        <GridAtom gap={1} style={{ flex: 1, width: "100%" }}>
          <TitleAtom
            type="span"
            style={{ fontSize: 12, textAlign: "center", width: "100%" }}
          >
            Nº do voo: {landing_data.flight_number}
          </TitleAtom>
        </GridAtom>

        {/* <DividingLineAtom /> */}

        {/* <GridAtom gap={1} style={{ flex: 1, width: "100%" }}>
          <TitleAtom
            type="span"
            style={{ fontSize: 12, textAlign: "right", width: "100%" }}
          >
            Terminal 3
          </TitleAtom>
        </GridAtom> */}
      </GridAtom>
      <DividingLineAtom
        orientation="h"
        style={{ background: "#397189", height: 1 }}
      />
      <GridAtom direction="row" gap={1} p={1}>
        {flight_time && (
          <GridAtom style={{ flex: 1, minWidth: 90 }}>
            <IconTextAtom
              icon={<AccessTimeFilledOutlinedIcon />}
              label={flight_time}
              className="Small"
              alignItems="flex-start"
            />
          </GridAtom>
        )}
        {flight_class && (
          <GridAtom style={{ flex: 1, minWidth: 90 }}>
            <IconTextAtom
              icon={<FlightClassRoundedIcon />}
              label={"classe " + flight_class}
              className="Small"
              alignItems="flex-start"
            />
          </GridAtom>
        )}
        {baggage_weight && (
          <GridAtom style={{ flex: 1, minWidth: 90 }}>
            <IconTextAtom
              icon={<LuggageRoundedIcon />}
              label={baggage_weight}
              className="Small"
              alignItems="flex-start"
            />
          </GridAtom>
        )}
        {kind_flight_fare && (
          <GridAtom style={{ flex: 1, minWidth: 90 }}>
            <IconTextAtom
              icon={<LockRoundedIcon />}
              label={kind_flight_fare}
              className="Small"
              alignItems="flex-start"
            />
          </GridAtom>
        )}
      </GridAtom>

      <DividingLineAtom
        orientation="h"
        style={{ background: "#397189", height: 1 }}
      />
    </GridAtom>
  );
};
