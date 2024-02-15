import { ApiResponse, TransformedData } from "./type";

export const pension_type_options = [
  { option: "Só alojamento", value: "RO" },
  { option: "Pequeno-almoço", value: "BB" },
  { option: "Meia pensão", value: "HB" },
  { option: "Pensão completa", value: "FB" },
  { option: "Tudo incluído", value: "AI" },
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

export const convertDateFormat = (dateStr: string): string => {
  const dateParts = dateStr?.split("-");
  return `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
};

export const decoderPensionType = (pensionType: string) => {
  let pensionTypeDecoded = "";

  pension_type_options.forEach((item) => {
    if (item.value === pensionType) {
      pensionTypeDecoded = item.option;
    }
  });

  return { pensionTypeDecoded };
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

export const TransformData = (apiData: ApiResponse[]): TransformedData[] => {
  return apiData.map((item) => {
    const timestamp = new Date(item.search_timestamp);
    const formattedTime = timestamp.toISOString().substring(11, 16);
    const { adultCount, childCount } = countAdultsAndChildren(
      item.distribution
    );
    const { statusDecoded } = decoderStatus(item.status ?? "");
    const { bookingTypeDecoded } = decoderBookingType(item.booking_type ?? "");
    const { pensionTypeDecoded } = decoderPensionType(item.pension_type ?? "");
    // Asegúrate de que todas las propiedades de TransformedData estén aquí
    return {
      action: item.id,
      time: formattedTime,
      estado: statusDecoded,
      hotel: item.hotel,
      local: `${item.region}, ${item.country}`,
      pensao: `${pensionTypeDecoded ?? ""}`,
      reserva: bookingTypeDecoded,
      checkinCheckout: `${convertDateFormat(
        item.check_in
      )} - ${convertDateFormat(item.check_out)}`,
      distribuicao: `${item.distribution.length} Quartos; ${adultCount} Adultos; ${childCount} Criança`,
    };
  });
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