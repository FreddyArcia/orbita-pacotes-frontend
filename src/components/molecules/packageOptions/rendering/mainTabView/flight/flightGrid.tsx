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
import './style.css'
import { AccordionBottom } from "./accordionBottom";

interface FlightGridProps {
  data: FullPackageData;
}
export const FlightGrid = ({ data }: FlightGridProps) => {
  const packageFlight = data.package_flight;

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
                            <AccordionTop flightData={itemFlight.outbound_flight_data}/>
                          ),
                          content: (
                            <AccordionBottom />
                          ),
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
                            <AccordionTop flightData={itemFlight.return_flight_data} returnFlight/>
                          ),
                          content: (
                            <AccordionBottom />
                          ),
                        },
                      ]}
                    />
                  </GridAtom>
                  <GridAtom
                    style={{
                      flex: 1,
                      maxWidth: 130,
                      background: "#397189",
                    }}
                    p={1}
                    alignItems="center"
                    justifyContent="center"
                    gap={1}
                  >
                    <TitleAtom
                      type="h2"
                      style={{
                        color: "#ffffff",
                        fontWeight: 700,
                      }}
                    >
                      {itemFlight.price.toFixed(2)} €
                    </TitleAtom>
                    <TitleAtom type="span" style={{ color: "#fff", fontSize: 14 }}>
                      Selecionado
                    </TitleAtom>
                    <ButtonAtom onClick={()=>{}} variant='outlined'>Selecionar</ButtonAtom>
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
