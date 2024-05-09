import { FiltersSidebar } from ".";
import { GridAtom, SelectAtom } from "../../../../../atoms";
import "./style.css";
import { FlightCard } from "./flightCard";
import { FullPackageData, PackageFlight } from "@/api/packages/type";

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
        style={{ flex: 1.5, minWidth: 260 }}
        alignItems="stretch"
      >
        <FiltersSidebar />
      </GridAtom>

      <GridAtom
        nameClass="PackageOptions_Grid"
        direction="row"
        style={{ flex: 5, minWidth: 300 }}
        gap={2}
      >
        <GridAtom style={{ flex: 1, maxWidth: 300 }}>
          <SelectAtom
            placeholder="Preço: baixo para alto"
            options={[{ option: "Preço: baixo para alto", value: "1" }]}
          />
        </GridAtom>

        <GridAtom gap={4}>
          {packageFlight.map((itemFlight: PackageFlight) => (
            <GridAtom key={itemFlight.id} direction="row">
              <FlightCard itemFlight={itemFlight} fullData={data} />
            </GridAtom>
          ))}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
