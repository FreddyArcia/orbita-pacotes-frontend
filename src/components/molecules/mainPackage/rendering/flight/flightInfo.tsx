import { GridAtom, TitleAndActionBtnAtom } from "../../../../atoms";
import FlightBackIcon from "@/assets/icons/flightBackIcon.svg";
import FlightIcon from "@/assets/icons/flightIcon.svg";
import { FlightDetailsBox } from "..";
import { PackageFlight } from "@/api/packages/type";

interface FlightInfoProps {
  package_flight: PackageFlight[]
  onCallBack: (n: number) => void;
}

export const FlightInfo = ({
  package_flight,
  onCallBack
}: FlightInfoProps) => {
  return (
    <GridAtom gap={4}>
      <TitleAndActionBtnAtom
        title="Voos"
        labelBtn="Alterar"
        clickCallBack={() => {
          onCallBack(1)
        }}
      />
      <GridAtom gap={8}>
        <GridAtom direction="row" gap={3} alignItems="center">
          <GridAtom style={{ flex: 1.6, minWidth: 30 }}>
            <img src={FlightIcon} alt="icon Flight" />
          </GridAtom>
          <GridAtom style={{ flex: 20, minWidth: 260 }} gap={1}>
            <FlightDetailsBox {...package_flight[0].outbound_flight} />
          </GridAtom>
        </GridAtom>
        <GridAtom direction="row" gap={3} alignItems="center">
          <GridAtom style={{ flex: 1.6, minWidth: 30 }}>
            <img src={FlightBackIcon} alt="icon Flight" />
          </GridAtom>
          <GridAtom style={{ flex: 20, minWidth: 260 }} gap={1}>
            <FlightDetailsBox {...package_flight[0].inbound_flight} />
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
