import { FlightDetailsBox, FlightDetailsBoxProps } from ".";
import { GridAtom } from "../../../../../../atoms";
import FlightIcon from "../../../../../../../assets/icons/flightIcon.svg";
import FlightBackIcon from "../../../../../../../assets/icons/flightBackIcon.svg";

interface AccordionTopProps {
  flightData: FlightDetailsBoxProps
  returnFlight?: boolean;
}

export const AccordionTop = ({flightData, returnFlight}: AccordionTopProps) => {
  return (
    <GridAtom direction="row" gap={2} alignItems="center">
      <GridAtom style={{ flex: 1.6 }}>
        <img src={returnFlight ? FlightBackIcon : FlightIcon} alt="icon Flight" />
      </GridAtom>
      <GridAtom style={{ flex: 20 }} gap={1}>
        <FlightDetailsBox {...flightData} />
      </GridAtom>
    </GridAtom>
  );
};
