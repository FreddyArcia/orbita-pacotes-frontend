import {
  Distributions,
  FullPackageData,
  FullPackageDetails,
  HotelStays,
  Hotels,
  PackageHotel,
  Rooms,
} from "@/api/packages/type";

const shortcutsPackData = (
  packData: FullPackageData,
  staysIndex?: number,
  distIndex?: number
) => {
  const packageHotel_ST: PackageHotel = packData?.package_hotel;
  const packageDetails_ST: FullPackageDetails = packData?.package_details;
  const hotelStays_ST: HotelStays = packageHotel_ST.hotel_stays[staysIndex!];
  const hotels_ST: Hotels = hotelStays_ST?.hotels[0];
  const hotelId_ST: number = hotels_ST.id as number;
  const distributions_ST: Distributions = hotels_ST?.distributions[distIndex!];
  const room_ST: Rooms = distributions_ST?.rooms[0];
  const roomId_ST: number = room_ST ? (room_ST.id as number) : 0;

  return {
    packageHotel_ST,
    packageDetails_ST,
    hotelStays_ST,
    hotels_ST,
    hotelId_ST,
    distributions_ST,
    room_ST,
    roomId_ST,
  };
};
export default shortcutsPackData;
