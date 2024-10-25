import {
  Distributions,
  FullPackageData,
  HotelStays,
  Hotels,
  PackageFlight,
  PackageServices,
  Rooms,
} from "@/api/packages/type";

export const newRoomSelected = (
  prev: FullPackageData,
  staysIndex: number,
  distIndex: number,
  newDataRoom: Rooms
): FullPackageData => {
  const updatedPackageData = { ...prev };
  const hotelStays_ST: HotelStays[] = [
    ...updatedPackageData?.package_hotel.hotel_stays,
  ];
  const hotel_ST: Hotels = hotelStays_ST[staysIndex].hotels[0];

  const distribution_ST: Distributions = hotel_ST.distributions[distIndex];
  
  distribution_ST.rooms = [newDataRoom];
  
  updatedPackageData.package_hotel.hotel_stays = hotelStays_ST;

  console.log('[newRoomSelected]', updatedPackageData)
  return updatedPackageData;
};

export const handleHotels = (hotels: Hotels[], hotelId: number) => {
  return hotels.find((hotel: Hotels) => {
    return hotel.id === hotelId;
  });
};

export const newHotelSelected = (
  prev: FullPackageData,
  staysIndex: number,
  hotels: Hotels[],
  hotelId: number
): FullPackageData => {
  const updatedPackageData = { ...prev };
  const hotelStays_ST: HotelStays[] = [
    ...updatedPackageData.package_hotel.hotel_stays,
  ];
  const hotels_ST: Hotels[] = hotelStays_ST[staysIndex].hotels;

  const hotelResult = handleHotels(hotels, hotelId);

  if (hotelResult) {
    hotels_ST[0] = hotelResult;
  }

  hotelStays_ST[staysIndex].hotels = hotels_ST;
  updatedPackageData.package_hotel.hotel_stays = hotelStays_ST;

  // console.log('[newHotelSelected]', updatedPackageData)
  return updatedPackageData;
};

export const handleFlight = (
  package_flight: PackageFlight[],
  flightId: number
) => {
  return package_flight.find((flight: PackageFlight) => {
    return flight.id === flightId;
  });
};

export const newFlightSelected = (
  prev: FullPackageData,
  package_flight: PackageFlight[],
  flightId: number
): FullPackageData => {
  const updatedPackageData = { ...prev };

  const packageFlight_ST: PackageFlight[] = [
    ...updatedPackageData.package_flight,
  ];
  const flight_ST: PackageFlight[] = [...packageFlight_ST];

  const hotelResult = handleFlight(package_flight, flightId);

  if (hotelResult) {
    flight_ST[0] = hotelResult;
  }

  updatedPackageData.package_flight = flight_ST;

  return updatedPackageData;
};

export const handleService = (
  package_services: PackageServices[],
  flightId: number
) => {
  return package_services.find((flight: PackageServices) => {
    return flight.id === flightId;
  });
};

export const newServiceSelected = (
  prev: FullPackageData,
  package_services: PackageServices[],
  serviceId: number
): FullPackageData => {
  const updatedPackageData = { ...prev };

  const packageServices_ST: PackageServices[] = [
    ...updatedPackageData.package_services,
  ];
  const service_ST: PackageServices[] = [...packageServices_ST];

  const hotelResult = handleService(package_services, serviceId);

  updatedPackageData.package_services = [...service_ST, hotelResult!];

  return updatedPackageData;
};

export const removeServiceById = (
  prev: FullPackageData,
  serviceId: number
): FullPackageData => {
  const updatedPackageData = { ...prev };

  const filteredPackageServices = updatedPackageData.package_services.filter(
    (service) => service.id !== serviceId
  );

  updatedPackageData.package_services = filteredPackageServices;

  return updatedPackageData;
};
