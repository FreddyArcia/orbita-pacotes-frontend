// OLD import { ApiResponse, TransformedData } from "./type";
import {
  Distributions,
  FullPackageData,
  HotelStays,
  Hotels,
  PackageFlight,
  PackageServices,
} from "./packages/type";

export const pension_type_options = [
  { option: "Só alojamento", value: "RO" },
  { option: "Pequeno-almoço", value: "BB" },
  { option: "Meia pensão", value: "HB" },
  { option: "Pensão completa", value: "FB" },
  { option: "Tudo incluído", value: "AI" },
  { option: "Tudo incluído", value: "TI" },
];

export const countAdultsAndChildren = (
  distribution: { guests: Array<{ type: string }> }[]
) => {
  let adultCount = 0;
  let childCount = 0;

  distribution.forEach((distributionItem) => {
    distributionItem.guests.forEach((guest) => {
      if (guest.type === "adult") {
        adultCount += 1;
      } else if (guest.type === "child") {
        childCount += 1;
      }
    });
  });

  return { adultCount, childCount };
};

export const decoderStatus = (status: string) => {
  let statusDecoded = "";
  if (status === "finished") {
    statusDecoded = "Completo";
  } else if (status === "processing") {
    statusDecoded = "Em processo";
  } else if (status === "error") {
    statusDecoded = "Error";
  } else {
    statusDecoded = "Sem Resultados";
  }

  return { statusDecoded };
};

export const decoderBookingType = (bookingType: string) => {
  let bookingTypeDecoded = "";
  if (bookingType === "economic") {
    bookingTypeDecoded = "Económico";
  } else if (bookingType === "premium") {
    bookingTypeDecoded = "Premium";
  } else {
    bookingTypeDecoded = " ";
  }

  return { bookingTypeDecoded };
};

export const convertDateFormat = (
  dateStr: string,
  resume?: boolean
): string => {
  //dateStr YYYY-MM-DD
  const date = dateStr?.split(" ")[0];
  const dateParts = date?.split("-");
  if (!dateParts) {
    return dateStr;
  }
  if (resume) {
    return `${dateParts[2]}/${dateParts[1]}/${dateParts[0].replace("20", "")}`;
  }
  return `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
};

export const summarizeTime = (time: string): string => {
  return time.split(":").slice(0, 2).join(":");
};

export const decoderPensionType = (pensionType: string) => {
  let pensionTypeDecoded = "";

  pension_type_options.forEach((item) => {
    if (item.value === pensionType) {
      pensionTypeDecoded = item.option;
    } else {
      item.value;
    }
  });

  return pensionTypeDecoded;
};

export const decoderGuestType = (guestType: string) => {
  if (guestType === "child") {
    return "Criança";
  }
  return "Adulto";
};

export const decoderPaymentType = (paymentType: string) => {
  if (paymentType === "pagar_depois") {
    return "Pagar Mais Tarde";
  }
  return paymentType;
};

export const numberOfNights = (checkinCheckout: string) => {
  const [startDate, endDate] = checkinCheckout.split(" - ");

  const startDateObj = new Date(startDate.split("/").reverse().join("-"));
  const endDateObj = new Date(endDate.split("/").reverse().join("-"));

  const startTimestamp = startDateObj.getTime();
  const endTimestamp = endDateObj.getTime();

  const diffInMs = endTimestamp - startTimestamp;

  return diffInMs / (1000 * 60 * 60 * 24);
};

export const distributionsText = (
  rooms?: number,
  adults?: number[] | null,
  children?: number[] | null,
  small?: boolean
) => {
  const nAdults = adults?.reduce((acc, curr) => acc + curr, 0);
  const nChildren = children?.reduce((acc, curr) => acc + curr, 0);
  const textRooms = `${rooms} quarto${rooms! > 1 ? "s" : ""}`;
  const textAdults =
    nAdults! > 0 ? `${nAdults} adulto${nAdults! > 1 ? "s" : ""}` : "";
  const textChildren =
    nChildren! > 0 ? `; ${nChildren} criança${nChildren! > 1 ? "s" : ""}` : "";
  return {
    text: (small ? "" : textRooms + "; ") + textAdults + textChildren,
    quantity: Number(nAdults) + Number(nChildren),
  };
};

export const handlePackFullPrice = (packData?: FullPackageData) => {
  let priceHotel = 0;
  let priceFligth = 0;
  let priceServices = 0;

  if (!packData?.package_hotel?.hotel_stays)
    return { fullPrice: 0, priceHotel, priceFligth, priceServices };

  packData?.package_hotel?.hotel_stays!.map((stay: HotelStays) => {
    stay.hotels.map((hotel: Hotels) => {
      hotel.distributions.map((distribution: Distributions) => {
        priceHotel += distribution.rooms[0].price;
      });
    });
  });

  packData?.package_flight.map((flight: PackageFlight) => {
    priceFligth += flight.price;
  });

  packData?.package_services.map((service: PackageServices) => {
    priceServices += service.price;
  });
  if (packData?.package_details.total_price) {
    const TotalPrice = Number(packData?.package_details.total_price);
    const fullPrice = TotalPrice + (priceHotel + priceFligth + priceServices);
    return { fullPrice, priceHotel, priceFligth, priceServices };
  }
  const fullPrice = priceHotel + priceFligth + priceServices;
  return { fullPrice, priceHotel, priceFligth, priceServices };
};
