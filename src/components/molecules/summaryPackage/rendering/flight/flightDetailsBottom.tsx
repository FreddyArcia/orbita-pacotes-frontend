import { GridAtom, IconTextAtom, RowAtom } from "../../../../atoms";
import AccessTimeFilledOutlinedIcon from "@mui/icons-material/AccessTimeFilledOutlined";
import FlightClassRoundedIcon from "@mui/icons-material/FlightClassRounded";
import LuggageRoundedIcon from "@mui/icons-material/LuggageRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";

export interface FlightDetailsBottomProps {
  baggage_weight: string;
  flight_time: string;
  flight_class: string;
  kind_flight_fare: string;
}
export const FlightDetailsBottom = ({
  baggage_weight,
  flight_time,
  flight_class,
  kind_flight_fare,
}: FlightDetailsBottomProps) => {
  return (
    <RowAtom gap={1} style={{flexFlow: 'wrap'}}>
      {flight_time && (
        <GridAtom style={{ flex: 1, minWidth: 85 }}>
          <IconTextAtom
            icon={<AccessTimeFilledOutlinedIcon />}
            label={flight_time}
            className="Small"
            alignItems="flex-start"
          />
        </GridAtom>
      )}

      {flight_class && (
        <GridAtom style={{ flex: 1, minWidth: 85 }}>
          <IconTextAtom
            icon={<FlightClassRoundedIcon />}
            label={`Classe ${flight_class}`}
            className="Small"
            alignItems="flex-start"
          />
        </GridAtom>
      )}

      {baggage_weight && (
        <GridAtom style={{ flex: 1, minWidth: 85 }}>
          <IconTextAtom
            icon={<LuggageRoundedIcon />}
            label={baggage_weight}
            className="Small"
            alignItems="flex-start"
          />
        </GridAtom>
      )}

      {kind_flight_fare && (
        <GridAtom style={{ flex: 1, minWidth: 85 }}>
          <IconTextAtom
            icon={<LockRoundedIcon />}
            label={kind_flight_fare}
            className="Small"
            alignItems="flex-start"
          />
        </GridAtom>
      )}
    </RowAtom>
  );
};
