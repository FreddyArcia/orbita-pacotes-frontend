import { FiltersSidebar } from ".";
import {
  AccordionAtom,
  ButtonAtom,
  CardAtom,
  GridAtom,
  TitleAtom,
} from "../../../../../atoms";
import { FullPackageData, PackageFlight } from "../bodyTabView";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { AccordionTop } from "./accordionTop";
import "./style.css";
import { AccordionBottom } from "./accordionBottom";
import { packDataStore } from "../../../../../../store/packDataAtom";
import { useAtom } from "jotai";
import { newFlightSelected } from "../../../utils/roomSelected";

interface FlightGridProps {
  data: FullPackageData;
}


export const FlightGrid = ({ data }: FlightGridProps) => {
  const [packData, setPackData] = useAtom(packDataStore);

  const flightId_ST: number = packData.package_flight[0].id;

  const packageFlight = data.package_flight;

  const onCellClicked = (flightId: number) => {
    if (flightId !== flightId_ST) {
      const newFlightId: number = flightId;

      setPackData((prev: FullPackageData) => {
        return newFlightSelected(prev, packageFlight, newFlightId);
      });
      
    } 
  };
  return (
    <GridAtom nameClass="FlightGrid" direction="row" gap={3}>
      <GridAtom
        nameClass="PackageOptions_Sidebar"
        direction="row"
        style={{ flex: 1.5 }}
        alignItems="stretch"
      >
        <FiltersSidebar />
      </GridAtom>

      <GridAtom
        nameClass="PackageOptions_Grid"
        direction="row"
        style={{ flex: 5 }}
        gap={2}
      >
        <GridAtom gap={4}>
          {packageFlight.map((itemFlight: PackageFlight) => (
            <GridAtom key={itemFlight.id} direction="row">
              <CardAtom>
                <GridAtom
                  nameClass="FlightGrid_Card"
                  direction="row"
                  alignItems="stretch"
                >
                  <GridAtom style={{ flex: 5 }}>
                    <AccordionAtom
                      expandIcon={<KeyboardArrowDownRoundedIcon />}
                      initialExpanded={false}
                      data={[
                        {
                          id: "outbound_flight",
                          header: (
                            <AccordionTop
                              flightData={itemFlight.outbound_flight_data}
                            />
                          ),
                          content: <AccordionBottom />,
                        },
                      ]}
                    />
                    <AccordionAtom
                      expandIcon={<KeyboardArrowDownRoundedIcon />}
                      initialExpanded={false}
                      data={[
                        {
                          id: "return_flight",
                          header: (
                            <AccordionTop
                              flightData={itemFlight.return_flight_data}
                              returnFlight
                            />
                          ),
                          content: <AccordionBottom />,
                        },
                      ]}
                    />
                  </GridAtom>
                  <GridAtom
                    style={{
                      flex: 1,
                      maxWidth: 130,
                      background:
                        flightId_ST === itemFlight.id ? "#397189" : "#fff",
                    }}
                    p={1}
                    alignItems="center"
                    justifyContent="center"
                    gap={1}
                  >
                    <TitleAtom
                      type="h2"
                      style={{
                        color:
                          flightId_ST === itemFlight.id ? "#ffffff" : "#397189",
                        fontWeight: 700,
                      }}
                    >
                      {itemFlight.price.toFixed(2)} €
                    </TitleAtom>
                    {flightId_ST === itemFlight.id ? (
                      <TitleAtom
                        type="span"
                        style={{ color: "#fff", fontSize: 14 }}
                      >
                        Selecionado
                      </TitleAtom>
                    ) : (
                      <ButtonAtom onClick={() => {onCellClicked(itemFlight.id)}} variant="outlined">
                        Selecionar
                      </ButtonAtom>
                    )}
                  </GridAtom>
                </GridAtom>
              </CardAtom>
            </GridAtom>
          ))}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
