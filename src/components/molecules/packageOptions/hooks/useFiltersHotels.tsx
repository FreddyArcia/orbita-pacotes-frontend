import { Hotels, PackageHotel } from "@/api/packages/type";

export const useFiltersHotels = (
  setFilteredData: React.Dispatch<React.SetStateAction<PackageHotel>>,
  originalData: PackageHotel
) => {
  const filterByTerm = (
    term: string,
    keys: (
      | keyof PackageHotel["hotel_stays"][0]["hotels"][0]
      | "room_type"
      | "pension_type"
    )[]
  ) => {
    setFilteredData(() => {
      if (!term.trim()) return originalData;

      const lowerCaseTerm = term.toLowerCase();
      const filteredStays = originalData.hotel_stays.map((stay) => ({
        ...stay,
        hotels: stay.hotels.filter((hotel) => {
          const matchesHotel = keys.some(
            (key) =>
              key in hotel &&
              hotel[key as keyof typeof hotel]
                ?.toString()
                .toLowerCase()
                .includes(lowerCaseTerm)
          );

          const matchesRooms = hotel.distributions.some((distribution) =>
            distribution.rooms.some((room) =>
              keys.some((key) =>
                key === "room_type" || key === "pension_type"
                  ? room[key]?.toString().toLowerCase().includes(lowerCaseTerm)
                  : false
              )
            )
          );

          return matchesHotel || matchesRooms;
        }),
      }));

      const result = {
        hotel_stays: filteredStays.filter((stay) => stay.hotels.length > 0),
      };

      return result.hotel_stays.length > 0 ? result : originalData;
    });
  };
  const calculateHotelValue = (hotel: Hotels): number => {
    return hotel.distributions.reduce((total, distribution) => {
      const minRoomPrice = Math.min(
        ...distribution.rooms.map((room) =>
          typeof room.price === "number" ? room.price : Number.MAX_VALUE
        )
      );
      return total + (minRoomPrice !== Number.MAX_VALUE ? minRoomPrice : 0);
    }, 0);
  };
  const calculateHotelMaxValue = (hotel: Hotels): number => {
    return hotel.distributions.reduce((total, distribution) => {
      const maxRoomPrice = Math.max(
        ...distribution.rooms.map((room) =>
          typeof room.price === "number" ? room.price : 0
        )
      );
      return total + maxRoomPrice;
    }, 0);
  };
  const filterByPrice = (minPrice: number, maxPrice: number) => {
    setFilteredData(() => {
      const filteredStays = originalData.hotel_stays.map((stay) => ({
        ...stay,
        hotels: stay.hotels.filter((hotel) => {
          const hotelMinValue = calculateHotelValue(hotel);
          const hotelMaxValue = calculateHotelMaxValue(hotel);

          // El hotel es válido si cualquier estimación cae dentro del rango
          return (
            (hotelMinValue >= minPrice && hotelMinValue <= maxPrice) ||
            (hotelMaxValue >= minPrice && hotelMaxValue <= maxPrice)
          );
        }),
      }));

      const result = {
        hotel_stays: filteredStays.filter((stay) => stay.hotels.length > 0),
      };

      return result.hotel_stays.length > 0 ? result : originalData;
    });
  };

  const filterByStars = (selectedStars: string[]) => {
    setFilteredData(() => {
      if (selectedStars.length === 0) return originalData;

      const filteredStays = originalData.hotel_stays.map((stay) => ({
        ...stay,
        hotels: stay.hotels.filter((hotel) =>
          selectedStars.includes(String(hotel.stars))
        ),
      }));

      const result = {
        hotel_stays: filteredStays.filter((stay) => stay.hotels.length > 0),
      };

      return result.hotel_stays.length > 0 ? result : originalData;
    });
  };

  const filterByRegimes = (selectedRegimes: string[]) => {
    setFilteredData(() => {
      if (selectedRegimes.length === 0) return originalData; // Mostrar todos los hoteles si no hay filtros activos

      const filteredStays = originalData.hotel_stays.map((stay) => ({
        ...stay,
        hotels: stay.hotels.filter((hotel) =>
          hotel.distributions.some((distribution) =>
            distribution.rooms.some((room) =>
              selectedRegimes.includes(String(room.pension_type))
            )
          )
        ),
      }));

      const result = {
        hotel_stays: filteredStays.filter((stay) => stay.hotels.length > 0),
      };

      return result.hotel_stays.length > 0 ? result : originalData;
    });
  };

  return {
    filterByTerm,
    filterByPrice,
    filterByStars,
    filterByRegimes,
  };
};
