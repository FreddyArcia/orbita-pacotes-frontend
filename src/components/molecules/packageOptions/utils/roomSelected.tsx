import { filterFirstItems } from "../../../organisms/gridResults/utils/filterFirstItems";
import {
  Distributions,
  HotelStays,
  Hotels,
  Rooms,
} from "../../mainPackage/rendering";
import { FullPackageData } from "../rendering";

export const newRoomSelected = (
  prev: FullPackageData,
  staysIndex: number,
  distIndex: number,
  newDataRoom: Rooms
): FullPackageData => {
  const updatedPackageData = { ...prev };
  const hotelStays_ST: HotelStays[] = [
    ...updatedPackageData.package_hotel.hotel_stays,
  ];
  const hotel_ST: Hotels = hotelStays_ST[staysIndex].hotels[0];
  const distribution_ST: Distributions = hotel_ST.distributions[distIndex];
  
  distribution_ST.rooms[0] = newDataRoom;
  updatedPackageData.package_hotel.hotel_stays = hotelStays_ST;

  console.log("\n[newRoomSelected]", distribution_ST);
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
  const hotels_ST: Hotels[] = [...hotelStays_ST[staysIndex].hotels];

  const hotelResult = handleHotels(hotels, hotelId);

  if (hotelResult) {
    hotels_ST[0] = hotelResult;
  }

  hotelStays_ST[staysIndex].hotels = hotels_ST;
  updatedPackageData.package_hotel.hotel_stays = hotelStays_ST;

  const clendData = filterFirstItems(updatedPackageData);

  console.log("\n[newHotelSelected]", hotels_ST);
  return clendData!;
};
