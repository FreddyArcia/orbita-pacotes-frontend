import { GridAtom, TitleAndActionBtnAtom } from "../../../../atoms";
import { FlightDetailsBox } from "..";
import { PackageFlight } from "@/api/packages/type";
import { SvgIcon } from "@/assets/icons";

interface FlightInfoProps {
  package_flight: PackageFlight[];
  onCallBack: (n: number) => void;
  simple?: boolean;
}

export const FlightInfo = ({
  package_flight,
  onCallBack,
  simple,
}: FlightInfoProps) => {
  return (
    <GridAtom gap={simple ? 1 : 4}>
      <TitleAndActionBtnAtom
        title="Voos"
        labelBtn={simple ? "" : "Alterar"}
        clickCallBack={() => {
          onCallBack(1);
        }}
      />
      <GridAtom gap={simple ? 4 : 8}>
        <GridAtom direction="row" gap={simple ? 1 : 3} alignItems="center">
          <GridAtom style={{ flex: 1.6, minWidth: 30 }}>
            <img src={SvgIcon.FlightIcon} alt="icon Flight" />
          </GridAtom>
          <GridAtom style={{ flex: 20, minWidth: 260 }} gap={1}>
            <FlightDetailsBox
              simple={simple}
              {...package_flight[0].outbound_flight}
            />
          </GridAtom>
        </GridAtom>
        <GridAtom direction="row" gap={simple ? 1 : 3} alignItems="center">
          <GridAtom style={{ flex: 1.6, minWidth: 30 }}>
            <img src={SvgIcon.FlightBackIcon} alt="icon Flight" />
          </GridAtom>
          <GridAtom style={{ flex: 20, minWidth: 260 }} gap={1}>
            <FlightDetailsBox
              simple={simple}
              {...package_flight[0].inbound_flight}
            />
          </GridAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
