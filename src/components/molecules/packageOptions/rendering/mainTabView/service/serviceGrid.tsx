import { useMemo, useState } from "react";
import { GridAtom } from "@/components/atoms";
import { ServiceCard } from "./serviceCard";
import { FullPackageData, PackageServices } from "@/api/packages/type";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { groupedServices } from "../../../utils/groupedServices";

interface ServiceGridProps {
  data: FullPackageData;
}
export const ServiceGrid = ({ data }: ServiceGridProps) => {
  const [packData] = useAtom(packDataStore);

  const [isOnlyList, ] = useState(false);

  const newPackageServices = useMemo(() => {
    if (data && packData) {
      const hotelIds = packData.package_hotel.hotel_stays.map(
        (item) => item.hotels[0].hotel_id
      );
      const sortedData = data?.package_services.filter(
        (service) => service.option_type !== "included"
      );
      return Object?.entries(groupedServices(sortedData!, hotelIds)!);
    }
  }, [data, packData]);
  const newPackageServicesIncludeds = useMemo(() => {
    if (data && packData) {
      const hotelIds = packData.package_hotel.hotel_stays.map(
        (item) => item.hotels[0].hotel_id
      );
      const sortedData = data?.package_services.filter(
        (service) => service.option_type === "included"
      );
      return Object?.entries(groupedServices(sortedData!, hotelIds)!);
    }
  }, [data, packData]);

  if (!newPackageServices) {
    return;
  }

  return (
    <GridAtom className="TabViewItem" direction="row" gap={3}>
      <GridAtom
        className={`PackageOptions_Grid ${isOnlyList ? "isOnlyList" : ""}`}
        direction="row"
        style={{ flex: 5 }}
        gap={2}
      >
        {newPackageServicesIncludeds &&
          newPackageServicesIncludeds.map(
            (services: [string, PackageServices[]], index: number) => {
              const newData = [...services[1]] as PackageServices[];
              const name = services[0] as string;
              return (
                <ServiceCard
                  key={`${name}_${index + 1}`}
                  data={newData}
                  onlyList
                />
              );
            }
          )}
        {newPackageServices &&
          newPackageServices.map(
            (services: [string, PackageServices[]], index: number) => {
              const newData = [...services[1]] as PackageServices[];
              const name = services[0] as string;

              return (
                <ServiceCard key={`${name}_${index + 1}`} data={newData} />
              );
            }
          )}
      </GridAtom>
    </GridAtom>
  );
};
