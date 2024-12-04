// OLD import { ApiResponse, TransformedData } from "./type";
import { ApiResponsePackages, FullPackageData } from "./packages/type";

export const pension_type_options = [
  { option: "Só alojamento", value: "RO" },
  { option: "Só alojamento +", value: "RO+" },
  { option: "Pequeno-almoço", value: "BB" },
  { option: "Pequeno-almoço +", value: "BB+" },
  { option: "Meia pensão", value: "HB" },
  { option: "Meia pensão +", value: "HB+" },
  { option: "Pensão completa", value: "FB" },
  { option: "Pensão completa +", value: "FB+" },
  { option: "Tudo incluído", value: "AI" },
  { option: "Tudo incluído +", value: "AI+" },
  { option: "Tudo incluído", value: "TI" },
  { option: "Tudo incluído +", value: "TI+" },
  { option: "Não reembolsável", value: "NR" },
  { option: "Não reembolsável +", value: "NR+" },
  { option: "Jantar buffet", value: "BD" },
  { option: "Jantar buffet +", value: "BD+" },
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
  const toNumber = (value: string | number | undefined | null): number => {
    const num = Number(value);
    return isNaN(num) ? 0 : num;
  };

  if (!packData) {
    return { fullPrice: 0, priceHotel: 0, priceFligth: 0, priceServices: 0 };
  }

  const mainTotalPrice = toNumber(packData.package_details?.total_price);

  const priceHotel =
    packData.package_hotel?.hotel_stays?.reduce((total, stay) => {
      return (
        total +
        stay.hotels.reduce((hotelTotal, hotel) => {
          return (
            hotelTotal +
            hotel.distributions.reduce((distTotal, distribution) => {
              const roomPrice = distribution.rooms?.[0]?.price;
              return distTotal + toNumber(roomPrice);
            }, 0)
          );
        }, 0)
      );
    }, 0) ?? 0;

  const priceFligth =
    packData.package_flight?.reduce((total, flight) => {
      return total + toNumber(flight.price);
    }, 0) ?? 0;

  const priceServices =
    packData.package_services?.reduce((total, service) => {
      return total + toNumber(service.price);
    }, 0) ?? 0;

  const baseFullPrice = priceHotel + priceFligth + priceServices;

  const fullPrice =
    packData.package_details?.default_zero &&
    packData.package_details?.total_price
      ? baseFullPrice + mainTotalPrice
      : baseFullPrice;

  return {
    fullPrice: Number(fullPrice.toFixed(2)),
    priceHotel: Number(priceHotel.toFixed(2)),
    priceFligth: Number(priceFligth.toFixed(2)),
    priceServices: Number(priceServices.toFixed(2)),
    mainTotalPrice: Number(mainTotalPrice.toFixed(2)),
  };
};

export const windmillError = async (
  error: any,
  handleAppError: (error: any, message: string) => ApiResponsePackages
) => {
  try {
    const message = JSON.parse(error.message.replace(/'/g, '"'));

    console.log("[Parsed Error Message]", message);

    return handleAppError(
      {
        detail: message.detail,
        status_code: Number(message.status_code),
        data: message.data,
      },
      String(message.detail)
    );
  } catch (parseError) {
    console.error("[Error Parsing]", parseError, error.message);
    return handleAppError(
      { detail: "Error al procesar el mensaje de error", status_code: 500 },
      "Error al procesar el mensaje de error"
    );
  }
};
