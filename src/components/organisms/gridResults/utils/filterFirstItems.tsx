import { FullPackageData } from "../../../molecules/packageOptions/rendering";


export const filterFirstItems = (data: FullPackageData): FullPackageData | null => {
    if (!data) return null;

    const firstItems = (obj: FullPackageData): FullPackageData => {
      if (obj.package_hotel?.hotel_stays) {
        const filteredHotelStays = obj.package_hotel.hotel_stays.map((stay) => {
          const firstHotel = stay.hotels[0];

          const filteredDistributions = firstHotel.distributions.map(distribution => ({
            ...distribution,
            rooms: [distribution.rooms[0]]
          }));

          return {
            ...stay,
            hotels: [{
              ...firstHotel,
              distributions: filteredDistributions
            }]
          };
        });
        return {
          ...obj,
          package_hotel: {
            ...obj.package_hotel,
            hotel_stays: filteredHotelStays
          },

          package_flight: [obj.package_flight[0]]
        };
      }
      
      return obj;
    };

    const newData = firstItems(data);
  return newData;
};
