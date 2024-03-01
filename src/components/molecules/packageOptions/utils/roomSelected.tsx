import { FullPackageData } from "../..";
import { filterFirstItems } from "../../../organisms/gridResults/utils/filterFirstItems";
import { Hotels, Rooms } from "../../mainPackage/rendering";

export const newRoomSelected = (
  prev: FullPackageData,
  staysIndex: number,
  hotelIndex: number,
  distIndex: number,
  newDataRoom: Rooms
): FullPackageData => {
  const updatedPackageData = { ...prev };
  const hotelStays = [...updatedPackageData.package_hotel.hotel_stays];
  console.log(
    "\nhotelStays",
    hotelStays[staysIndex].hotels,
    "\nstaysIndex",
    staysIndex,
    "\nhotelIndex",
    hotelIndex,
    "\ndistIndex",
    distIndex
  );
  hotelStays[staysIndex].hotels[0].distributions[distIndex].rooms[0] =
    newDataRoom;

  updatedPackageData.package_hotel.hotel_stays = hotelStays;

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

  const updatedHotelStays = [...updatedPackageData.package_hotel.hotel_stays];
  const updatedHotels = [...updatedHotelStays[staysIndex].hotels];

  const hotelResult = handleHotels(hotels, hotelId);

  if (hotelResult) {
    updatedHotels[0] = hotelResult;
  }

  updatedHotelStays[staysIndex].hotels = updatedHotels;
  updatedPackageData.package_hotel.hotel_stays = updatedHotelStays;

  const clendData = filterFirstItems(updatedPackageData);

  return clendData!;
};
