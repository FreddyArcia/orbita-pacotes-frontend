import {
  AccordionAtom,
  ButtonAtom,
  CardAtom,
  GridAtom,
  TitleAtom,
} from "../../../../../atoms";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { AccordionTop } from "./accordionTop";
import { AccordionBottom } from "./accordionBottom";
import { useAtom } from "jotai";
import { newFlightSelected } from "../../../utils/roomSelected";
import { FullPackageData, PackageFlight } from "@/api/packages/type";
import { packDataStore } from "@/store/packages/packDataAtom";
import { formatNumberWithCommas } from "@/utils";

interface FildhtCardProps {
  itemFlight: PackageFlight;
  fullData: FullPackageData;
}

export const FlightCard = ({ itemFlight, fullData }: FildhtCardProps) => {
  const [packData, setPackData] = useAtom(packDataStore);
  const flightId_ST: number = packData?.package_flight[0].id;
  const packageFlight = fullData.package_flight;

  const onCellClicked = (flightId: number) => {
    if (flightId !== flightId_ST) {
      const newFlightId: number = flightId;

      setPackData((prev: FullPackageData) => {
        return newFlightSelected(prev, packageFlight, newFlightId);
      });
    }
  };

  const formatePrice = (price: number) => {
    const newValue = Number(price) - Number(packData.package_flight[0].price);
    if (newValue >= 0)
      return `+${formatNumberWithCommas(Number(newValue.toFixed(2)))}`;
    return `${formatNumberWithCommas(Number(newValue.toFixed(2)))}`;
  };
  
  return (
    <CardAtom>
      <GridAtom
        className="FlightGrid_Card"
        direction="row"
        alignItems="stretch"
      >
        <GridAtom style={{ flex: 10 }}>
          <AccordionAtom
            expandIcon={<KeyboardArrowDownRoundedIcon />}
            initialExpanded={false}
            data={[
              {
                id: "outbound_flight",
                header: <AccordionTop flight={itemFlight.outbound_flight} />,
                content: <AccordionBottom flight={itemFlight} />,
              },
            ]}
          />
          <AccordionAtom
            expandIcon={<KeyboardArrowDownRoundedIcon />}
            initialExpanded={false}
            data={[
              {
                id: "inbound_flight",
                header: (
                  <AccordionTop
                    flight={itemFlight.inbound_flight}
                    returnFlight
                  />
                ),
                content: <AccordionBottom flight={itemFlight} returnFlight />,
              },
            ]}
          />
        </GridAtom>
        <GridAtom
          style={{
            flex: 1,
            minWidth: 140,
            background: flightId_ST === itemFlight.id ? "#397189" : "#fff",
          }}
          p={1}
          alignItems="center"
          justifyContent="center"
          gap={1}
        >
          <TitleAtom
            type="h2"
            style={{
              color: flightId_ST === itemFlight.id ? "#ffffff" : "#397189",
              fontWeight: 700,
            }}
          >
            {formatePrice(Number(itemFlight.price))} €
          </TitleAtom>
          {flightId_ST === itemFlight.id ? (
            <TitleAtom type="span" style={{ color: "#fff", fontSize: 14 }}>
              Selecionado
            </TitleAtom>
          ) : (
            <ButtonAtom
              onClick={() => {
                onCellClicked(itemFlight.id);
              }}
              variant="outlined"
            >
              Selecionar
            </ButtonAtom>
          )}
        </GridAtom>
      </GridAtom>
    </CardAtom>
  );
};
