import { useMemo, useState } from "react";
import { GridAtom } from "@/components/atoms";
import { ServiceCard } from "./serviceCard";
import { groupedServices } from "../../../utils/groupedServices";
import { FullPackageData, PackageServices } from "@/api/packages/type";

interface ServiceGridProps {
  data: FullPackageData;
}
export const ServiceGrid = ({ data }: ServiceGridProps) => {
  const packageServices = data.package_services;
  const [isOnlyList, setIsOnlyList] = useState(false)

  const newPackageServices = useMemo(
    () => Object.entries(groupedServices(packageServices)),
    [packageServices]
  );

  return (
    <GridAtom className="TabViewItem" direction="row" gap={3}>
      <GridAtom
        className={`PackageOptions_Grid ${isOnlyList ? 'isOnlyList' : ''}`}
        direction="row"
        style={{ flex: 5 }}
        gap={2}
      >
        {newPackageServices.map(
          (services: [string, PackageServices[]], index: number) => {
            const newData = services[1] as PackageServices[];
            const filterData: PackageServices[] = newData.filter(
              (item) => item.option_type != "included"
            );
            if (filterData.length === 0) {
              !isOnlyList && setIsOnlyList(true)
              return (
                <ServiceCard
                  key={`${services[0]}_${index + 1}`}
                  data={newData}
                  onlyList
                />
              );
            }
            return (
              <ServiceCard
                key={`${services[0]}_${index + 1}`}
                data={filterData}
              />
            );
          }
        )}
      </GridAtom>
    </GridAtom>
  );
};
