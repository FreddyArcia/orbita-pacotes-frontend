import {
  GetBookingDetailsResponse,
  GuestData,
} from "@/api/packages/bookings/type";
import { BoxListData } from "../components/dataListBox";
import { useMemo } from "react";
import {
  HotelStays,
  PackageFlight,
  PackageServices,
} from "@/api/packages/type";
import { numberOfNights, summarizeTime } from "@/api/utils";
import { renderDistributionsToString } from "@/components/molecules/mainPackage/rendering/hotel/lib/renderDistributions";
import { formatNumberWithCommas, uxDateFormat } from "@/utils";

export const useBookingDetail = (
  bookingData: GetBookingDetailsResponse | null
) => {
  const serviceData: BoxListData[][] | undefined = useMemo(() => {
    if (!bookingData) return undefined;
    const { package_services } = bookingData.selected_data;
    const presetData = package_services.map((ser: PackageServices) => [
      { option: "Título", value: ser.title },
      { option: "Descrição", value: ser.description },
      { option: "Quantidade", value: ser.quantity ?? "" },
      { option: "Data", value: ser.date ?? "" },
      { option: "Situação", value: ser.status ?? "" },
      { option: "Tipo", value: ser.type ?? "" },
    ]);
    return presetData;
  }, [bookingData]);

  const passengersData: BoxListData[][] | undefined = useMemo(() => {
    if (!bookingData) return undefined;
    const { guest_data } = bookingData;
    const presetData = guest_data.map((guest: GuestData) => [
      { option: "Título", value: guest.title ?? "" },
      { option: "Nome", value: `${guest.name ?? ""} ${guest.last_name ?? ""}` },
      { option: "Seguro", value: guest.insurance ?? "" },
      { option: "Nacionalidade", value: guest.nationality },
      {
        option: "Data de Nascimento",
        value: uxDateFormat(guest.birthday, true),
      },
      { option: "Email", value: guest.email },
      { option: "Empresa", value: guest.company ?? "" },
      { option: "Sexo", value: "" },
      { option: "Telefone", value: "" },
      { option: "Tipo de documento", value: "" },
      { option: "Documento", value: "" },
      { option: "Data de emissão", value: "" },
      { option: "Data de validade", value: "" },
      { option: "País de emissão", value: "" },
    ]);
    return presetData;
  }, [bookingData]);

  const hotelsData: BoxListData[][] | undefined = useMemo(() => {
    if (!bookingData) return undefined;
    const { hotel_stays } = bookingData.selected_data.package_hotel;
    const presetData = hotel_stays.map((stay: HotelStays) => [
      { option: "Nome", value: stay.hotels[0].hotel_name },
      {
        option: "Local",
        value: stay.hotels[0].hotel_address,
      },
      {
        option: "Data",
        value: `${uxDateFormat(stay.check_in, true)} - ${uxDateFormat(
          stay.check_out,
          true
        )}  (${numberOfNights(`${stay.check_in} - ${stay.check_out}`)} Noites)`,
      },
      {
        option: "Hóspedes",
        value: "",
      },
      {
        option: "Quartos",
        value:
          stay.hotels[0].distributions.length > 0
            ? renderDistributionsToString(stay.hotels[0])
            : "",
      },
    ]);
    return presetData;
  }, [bookingData]);

  const flightData: BoxListData[][] | undefined = useMemo(() => {
    if (!bookingData) return undefined;
    const { package_flight } = bookingData.selected_data;
    const presetData = package_flight.map((flight: PackageFlight) => {
      const { outbound_flight, inbound_flight } = flight;
      const outboundFlightData = [
        {
          option: "Tipo",
          value: "Voo de ida",
        },
        {
          option: "Día de saída",
          value:
            uxDateFormat(
              outbound_flight.flight_dates.take_off_data.flight_date,
              true
            ) +
            " | " +
            summarizeTime(outbound_flight.flight_dates.take_off_data.time!),
        },
        {
          option: "Día de chegada",
          value:
            uxDateFormat(
              outbound_flight.flight_dates.landing_data.flight_date,
              true
            ) +
            " | " +
            summarizeTime(outbound_flight.flight_dates.landing_data.time!),
        },
        {
          option: "Endereço",
          value:
            outbound_flight.flight_dates.take_off_data.airport_code +
            " -> " +
            outbound_flight.flight_dates.landing_data.airport_code,
        },
      ];
      const inboundFlightData = [
        {
          option: "Tipo",
          value: "Voo de regresso",
        },
        {
          option: "Día de saída",
          value:
            uxDateFormat(
              inbound_flight.flight_dates.take_off_data.flight_date,
              true
            ) +
            " | " +
            summarizeTime(inbound_flight.flight_dates.take_off_data.time!),
        },
        {
          option: "Día de chegada",
          value:
            uxDateFormat(
              inbound_flight.flight_dates.landing_data.flight_date,
              true
            ) +
            " | " +
            summarizeTime(inbound_flight.flight_dates.landing_data.time!),
        },

        {
          option: "Endereço",
          value:
            inbound_flight.flight_dates.take_off_data.airport_code +
            " -> " +
            inbound_flight.flight_dates.landing_data.airport_code,
        },
      ];
      return [outboundFlightData, inboundFlightData];
    });
    return presetData[0];
  }, [bookingData]);

  const paymentInfo: BoxListData[] | undefined = useMemo(() => {
    if (!bookingData) return undefined;
    const { package_details } = bookingData.selected_data;
    const presetData = [
      {
        option: "Valor Pendente",
        value:
          formatNumberWithCommas(Number(package_details.total_price ?? "0")) +
          " €",
      },
      { option: "Tipo de Pagamento", value: "---" },
      {
        option: "Preço (PVP)",
        value:
          formatNumberWithCommas(Number(package_details.price_pvp ?? "0")) +
          " €",
      },
      {
        option: "Comissionável",
        value:
          formatNumberWithCommas(
            Number(package_details.commissionable_price ?? "0")
          ) + "€",
      },
      {
        option: "Não comissionável",
        value:
          formatNumberWithCommas(
            Number(package_details.noncommissionable_price ?? "0")
          ) + " €",
      },
      {
        option: "Comissão (%)",
        value:
          formatNumberWithCommas(
            Number(package_details?.commition_percentage ?? "0")
          ) + " %",
      },
      {
        option: "Comissão (€)",
        value:
          formatNumberWithCommas(
            Number(package_details.commition_value ?? "0")
          ) + " €",
      },
      {
        option: "Imposto de comissão",
        value:
          formatNumberWithCommas(
            Number(package_details.commition_taxes ?? "0")
          ) + " €",
      },
      {
        option: "Preço líquido",
        value:
          formatNumberWithCommas(Number(package_details.net_price ?? "0")) +
          " €",
      },
      {
        option: "Preço total",
        value:
          formatNumberWithCommas(Number(package_details.total_price ?? "0")) +
          " €",
      },
    ];
    return presetData;
  }, [bookingData]);

  const agentInfoData: BoxListData[] | undefined = useMemo(() => {
    if (!bookingData) return undefined;
    const { agency_data } = bookingData;
    const presetData = [
      { option: "Referência da agência", value: agency_data[0].ref },
      { option: "Agente", value: agency_data[0].name },
      { option: "Telefone do cliente", value: agency_data[0].client_phone },
    ];
    if (bookingData.collections && bookingData.collections.length > 0) {
      return [
        ...presetData,
        {
          option: "Coleção atual",
          value: `${bookingData.collections.map((i, inx) => {
            return inx === 0 ? i.reference_code : `, ${i.reference_code}`;
          })}`,
        },
      ];
    }
    return presetData;
  }, [bookingData]);

  const taxInfoData: BoxListData[] | undefined = useMemo(() => {
    if (!bookingData) return undefined;
    const { tax_data } = bookingData;
    const presetData = [
      { option: "NIF", value: tax_data[0].nif },
      { option: "Nome", value: `${tax_data[0].name} ${tax_data[0].last_name}` },
      { option: "Empresa", value: tax_data[0].company },
      { option: "Cidade", value: tax_data[0].city },
      { option: "País", value: tax_data[0].country },
      { option: "Morada", value: tax_data[0].address },
      { option: "Código postal", value: tax_data[0].zip_code },
    ];
    return presetData;
  }, [bookingData]);

  const generalInfoData: BoxListData[] | undefined = useMemo(() => {
    if (!bookingData) return undefined;
    const { booking } = bookingData;
    const presetData = [
      {
        option: "Código de Referência DataSync",
        value: booking.provider_token ?? "",
      },
      { option: "Código de reserva", value: booking.booking_uuid ?? "" },
      { option: "Operadora", value: booking.provider ?? "" },
      {
        option: "Data de criação de reserva",
        value: uxDateFormat(booking.updated_at, true),
      },
      { option: "Estado", value: booking.booking_status ?? "" },
    ];

    return presetData;
  }, [bookingData]);

  return {
    hotelsData,
    serviceData,
    passengersData,
    flightData,
    paymentInfo,
    agentInfoData,
    taxInfoData,
    generalInfoData,
  };
};
