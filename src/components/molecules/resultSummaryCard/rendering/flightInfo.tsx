import { CardAtom, GridAtom, TitleAndActionBtnAtom } from "../../../atoms";
import FlightBackIcon from "../../../../assets/icons/flightBackIcon.svg";
import FlightIcon from "../../../../assets/icons/flightIcon.svg";
import { FlightDetailsBox, FlightDetailsBoxProps } from ".";

interface FlightInfoProps {
  outbound_flight_data: FlightDetailsBoxProps;
  return_flight_data: FlightDetailsBoxProps;
}

export const FlightInfo = ({
  outbound_flight_data,
  return_flight_data,
}: FlightInfoProps) => {
  return (
    <GridAtom gap={2}>
      <TitleAndActionBtnAtom
        title="Voos"
        labelBtn="Alterar"
        clickCallBack={() => {
          console.log("[clickCallBack Alterar]");
        }}
      />
      <CardAtom
        type="box"
        collapseData={{
          body: "Hola",
          cardActions: true,
          fullAction: true,
        }}
      >
        <GridAtom direction="row" gap={2}>
          <GridAtom style={{ flex: 1.75 }}>
            <img src={FlightIcon} alt="icon Flight" />
          </GridAtom>
          <GridAtom style={{ flex: 20 }} gap={1}>
            <FlightDetailsBox {...outbound_flight_data} />
          </GridAtom>
          <GridAtom style={{ flex: 0.5 }}>
            <br />
          </GridAtom>
        </GridAtom>
      </CardAtom>
      <CardAtom
        type="box"
        collapseData={{
          body: "Hola",
          cardActions: true,
          fullAction: true,
        }}
      >
        <GridAtom direction="row" gap={2}>
          <GridAtom style={{ flex: 1.75 }}>
            <img src={FlightBackIcon} alt="icon Flight" />
          </GridAtom>
          <GridAtom style={{ flex: 20 }} gap={1}>
            <FlightDetailsBox {...return_flight_data} />
          </GridAtom>
          <GridAtom style={{ flex: 0.5 }}>
            <br />
          </GridAtom>
        </GridAtom>
      </CardAtom>
    </GridAtom>
  );
};
