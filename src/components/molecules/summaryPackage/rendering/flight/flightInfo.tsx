import { GridAtom, TitleAndActionBtnAtom } from "../../../../atoms";
import { FlightDetailsBox } from "..";
import { PackageFlight } from "@/api/packages/type";
import { SvgIcon } from "@/assets/icons";

interface FlightInfoProps {
  package_flight: PackageFlight[];
  onCallBack?: (n: number) => void;
}

export const FlightInfo = ({ package_flight, onCallBack }: FlightInfoProps) => {
  return (
    <GridAtom gap={4}>
      <TitleAndActionBtnAtom
        title="Voos"
        labelBtn={onCallBack && "Alterar"}
        clickCallBack={() => {
          onCallBack && onCallBack(1);
        }}
      />
      <GridAtom gap={8}>
        <GridAtom direction="row" gap={3} alignItems="center">
          <GridAtom style={{ flex: 1.6, minWidth: 30 }}>
            <img src={SvgIcon.FlightIcon} alt="icon Flight" />
          </GridAtom>
          <GridAtom style={{ flex: 20, minWidth: 260 }} gap={1}>
            <FlightDetailsBox {...package_flight[0].outbound_flight} />
          </GridAtom>
        </GridAtom>
        <GridAtom direction="row" gap={3} alignItems="center">
          <GridAtom style={{ flex: 1.6, minWidth: 30 }}>
            <img src={SvgIcon.FlightBackIcon} alt="icon Flight" />
          </GridAtom>
          <GridAtom style={{ flex: 20, minWidth: 260 }} gap={1}>
            <FlightDetailsBox {...package_flight[0].inbound_flight} />
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
