import { FiltersSidebar } from ".";
import { GridAtom } from "../../../../../atoms";
import "./style.css";
import { FlightCard } from "./flightCard";
import { FullPackageData, PackageFlight } from "@/api/packages/type";
import useWindowSize from "@/hooks/useWindowSize";
import { useState } from "react";

interface FlightGridProps {
  data: FullPackageData;
}

export const FlightGrid = ({ data }: FlightGridProps) => {
  const [filteredData, setFilteredData] = useState(data.package_flight);
  const { width } = useWindowSize();

  return (
    <GridAtom className="FlightGrid" direction="row" gap={3}>
      {width >= 1124 && (
        <GridAtom
          className="PackageOptions_Sidebar"
          direction="row"
          style={{ flex: 1.5, minWidth: 260 }}
          alignItems="stretch"
        >
          <FiltersSidebar
            setFilteredData={setFilteredData}
            originalData={data.package_flight}
          />
        </GridAtom>
      )}

      <GridAtom
        className="PackageOptions_Grid"
        direction="row"
        style={{ flex: 5, minWidth: 300 }}
        gap={2}
      >
        <GridAtom gap={4}>
          {filteredData.map((itemFlight: PackageFlight) => (
            <GridAtom key={itemFlight.id} direction="row">
              <FlightCard itemFlight={itemFlight} fullData={data} />
            </GridAtom>
          ))}
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
