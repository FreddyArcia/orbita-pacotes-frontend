import { useMemo } from "react";
import { GridAtom } from "@/components/atoms";
import { ServiceCard } from "./serviceCard";
import { groupedServices } from "../../../utils/groupedServices";
import { FullPackageData } from "@/api/packages/type";

interface ServiceGridProps {
  data: FullPackageData;
}
export const ServiceGrid = ({ data }: ServiceGridProps) => {
  const packageServices = data.package_services

  const newPackageServices = useMemo(
    () => Object.entries(groupedServices(packageServices)),
    [packageServices]
  );

  return (
    <GridAtom nameClass="TabViewItem" direction="row" gap={3}>
      <GridAtom
        nameClass="PackageOptions_Grid"
        direction="row"
        style={{ flex: 5 }}
        gap={2}
      >
        {newPackageServices.map((services: any, index: number) => {
          return (
            <ServiceCard
              key={`${services[0]}_${index + 1}`}
              data={services[1]}
            />
          );
        })}
      </GridAtom>
    </GridAtom>
  );
};
