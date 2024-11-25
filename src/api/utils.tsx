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
  { option: "Não Reembolsável", value: "NR" },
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

export const summarizeTime = (time: string): string => {
  return time.split(":").slice(0, 2).join(":");
};

export const decoderPensionType = (pensionType: string) => {
  const splitPt = pensionType.split("/");
  const findData = splitPt.map(
    (pt, ptInx) =>
      pension_type_options.find((i) => i.value === pt)?.option ?? splitPt[ptInx]
  );
  return findData?.join(", ") ?? pensionType;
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
        priceHotel += Number(distribution.rooms[0].price);
      });
    });
  });

  packData?.package_flight.map((flight: PackageFlight) => {
    priceFligth += Number(flight.price);
  });

  packData?.package_services.map((service: PackageServices) => {
    priceServices += Number(service.price);
  });
  if (
    packData?.package_details.total_price &&
    packData?.package_details.default_zero
  ) {
    const TotalPrice = Number(packData?.package_details.total_price);
    const fullPrice = TotalPrice + (priceHotel + priceFligth + priceServices);

    return { fullPrice, priceHotel, priceFligth, priceServices };
  }
  const fullPrice = priceHotel + priceFligth + priceServices;
  return { fullPrice, priceHotel, priceFligth, priceServices };
};
