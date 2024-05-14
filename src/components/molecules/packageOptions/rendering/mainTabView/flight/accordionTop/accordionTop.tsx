
import { GridAtom } from "../../../../../../atoms";
import FlightIcon from "../../../../../../../assets/icons/flightIcon.svg";
import FlightBackIcon from "../../../../../../../assets/icons/flightBackIcon.svg";
import { FlightDetailsBox } from ".";
import { FlightDetails } from "@/api/packages/type";

interface AccordionTopProps {
  flight: FlightDetails;
  returnFlight?: boolean;
}

export const AccordionTop = ({flight, returnFlight}: AccordionTopProps) => {
  return (
    <GridAtom direction="row" gap={2} alignItems="center">
      <GridAtom style={{ flex: 1.6, minWidth: 30 }}>
        <img src={returnFlight ? FlightBackIcon : FlightIcon} alt="icon Flight" />
      </GridAtom>
      <GridAtom style={{ flex: 20, minWidth: 130 }} gap={1}>
        <FlightDetailsBox flight={flight} />
      </GridAtom>
    </GridAtom>
  );
};
