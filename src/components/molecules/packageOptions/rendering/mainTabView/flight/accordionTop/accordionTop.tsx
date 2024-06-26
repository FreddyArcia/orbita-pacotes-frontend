import { GridAtom } from "../../../../../../atoms";
import { FlightDetailsBox } from ".";
import { FlightDetails } from "@/api/packages/type";
import { SvgIcon } from "@/assets/icons";

interface AccordionTopProps {
  flight: FlightDetails;
  returnFlight?: boolean;
}

export const AccordionTop = ({ flight, returnFlight }: AccordionTopProps) => {
  return (
    <GridAtom direction="row" gap={2} alignItems="center">
      <GridAtom style={{ flex: 1.6, minWidth: 30 }}>
        <img
          src={returnFlight ? SvgIcon.FlightBackIcon : SvgIcon.FlightIcon}
          alt="icon Flight"
        />
      </GridAtom>
      <GridAtom style={{ flex: 20, minWidth: 130 }} gap={1}>
        <FlightDetailsBox flight={flight} />
      </GridAtom>
    </GridAtom>
  );
};
