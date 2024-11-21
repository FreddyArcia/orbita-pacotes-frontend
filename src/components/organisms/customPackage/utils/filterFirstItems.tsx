import { FullPackageData, PackageServices } from "@/api/packages/type";

export const filterFirstItems = (data: FullPackageData): FullPackageData => {
  if (!data) return data;

  const firstItems = (obj: FullPackageData | null): FullPackageData | null => {
    if (!obj) return null;

    const filteredHotelStays =
      obj?.package_hotel?.hotel_stays?.map((stay) => {
        const firstHotel = stay.hotels?.[0];
        if (!firstHotel) return stay;

        const filteredDistributions = firstHotel.distributions.map(
          (distribution) => ({
            ...distribution,
            rooms: distribution.rooms.slice(0, 1),
          })
        );

        return {
          ...stay,
          hotels: [
            {
              ...firstHotel,
              distributions: filteredDistributions,
            },
          ],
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
    const hotelIds = data.package_hotel.hotel_stays.map(
      (item) => item.hotels[0].hotel_id
    );
    const includedServices = {
      ...data,
      package_services: data.package_services
        .filter(
          (service) =>
            service.hotel_id && hotelIds && hotelIds.includes(service.hotel_id)
        )
        .filter(
          (servise: PackageServices) => servise.option_type === "included"
        ),
    };
    return includedServices;
  };

  const newDataByFirstItem = firstItems(data);
  const newData = includedServices(newDataByFirstItem!);
  return newData;
};
