import { FullPackageData } from "@/api/packages/type";
import { PackageServices } from "../../../molecules/mainPackage/rendering";

export const filterFirstItems = (
  data: FullPackageData
): FullPackageData | null => {
  if (!data) return null;

    const firstItems = (obj: FullPackageData | null): FullPackageData | null => {
      if (!obj) return null;
    
      const filteredHotelStays = obj.package_hotel?.hotel_stays?.map(stay => {
        const firstHotel = stay.hotels?.[0];
        if (!firstHotel) return stay;
    
        const filteredDistributions = firstHotel.distributions.map(distribution => ({
          ...distribution,
          rooms: distribution.rooms.slice(0, 1),
        }));
    
        return {
          ...stay,
          hotels: [{
            ...firstHotel,
            distributions: filteredDistributions,
          }],
        };
      }) ?? [];
    
      return {
        ...obj,
        package_hotel: {
          ...obj.package_hotel,
          hotel_stays: filteredHotelStays,
        },
        package_flight: obj.package_flight.slice(0, 1),
      };
    };

  const includedServices = (data: FullPackageData) => {
    const includedServices = {
      ...data,
      package_services: data.package_services.filter(
        (servise: PackageServices) => servise.option_type === "included"
      ),
    };
    return includedServices;
  };

  const newDataByFirstItem = firstItems(data);
  const newData = includedServices(newDataByFirstItem!);
  return newData;
};
