import { useState, useEffect } from 'react';
import { FullPackageData } from '../../../molecules';

const useFilterFirstItems = (data: FullPackageData): FullPackageData => {
  const [filteredData, setFilteredData] = useState<FullPackageData | null>(null);

  useEffect(() => {
    if (!data) return;

    const filterFirstItems = (obj: FullPackageData): FullPackageData => {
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
          }
        };
      }

      return obj;
    };

    const newData = filterFirstItems(data);
    setFilteredData(newData);

  }, [data]);

  return filteredData!;
};

export default useFilterFirstItems;
