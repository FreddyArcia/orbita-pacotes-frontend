import {
  ContainerAtom,
  GridAtom,
  TitleAtom,
} from "../../atoms";
import { DataListBox } from "./components/dataListBox";
import { MultipleDataListBox } from "./components/multipleDataListBox";
import { HeaderActions } from "./components/headerActions";
import { ExtraInfo } from "@/components/molecules/extraInfo";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { get_booking_details } from "@/api/packages/bookings";
import { GetBookingDetailsResponse } from "@/api/packages/bookings/type";
import { useBookingDetail } from "./hooks/useBookingDetail";
export interface BookingDetailData {}

export const BookingDetailOrganism = () => {
  const { booking_uuid } = useParams();
  const [bookingData, setBookingData] =
    useState<GetBookingDetailsResponse | null>(null);

  useEffect(() => {
    if (booking_uuid) {
      get_booking_details({ booking_uuid }).then((response) => {
        setBookingData(response.data as GetBookingDetailsResponse);
      });
    }
  }, [booking_uuid]);

  const {
    serviceData,
    passengersData,
    hotelsData,
    flightData,
    paymentInfo,
    agentInfoData,
    taxInfoData,
    generalInfoData,
  } = useBookingDetail(bookingData);

  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <HeaderActions bookingData={bookingData!} />

        {generalInfoData && (
          <DataListBox title="Informações gerais" data={generalInfoData} />
        )}

        {agentInfoData && (
          <DataListBox title="Dados da agência" data={agentInfoData} />
        )}

        {taxInfoData && (
          <DataListBox title="Informações de tax" data={taxInfoData} />
        )}

        {paymentInfo && (
          <DataListBox title="Informações de pagamento" data={paymentInfo} />
        )}

        {hotelsData && (
          <GridAtom gap={2.3}>
            <TitleAtom type="h2">Informações de alojamento</TitleAtom>
            <MultipleDataListBox data={hotelsData} subTitle="Estadia" />
          </GridAtom>
        )}

        {flightData && (
          <GridAtom gap={2.3}>
            <TitleAtom type="h2">Informações de voos</TitleAtom>
            <MultipleDataListBox data={flightData} subTitle="Voo" />
          </GridAtom>
        )}

        {passengersData && (
          <GridAtom gap={2.3}>
            <TitleAtom type="h2">Passageiros</TitleAtom>
            <MultipleDataListBox data={passengersData} subTitle="Passageiro" />
          </GridAtom>
        )}

        {serviceData && (
          <GridAtom gap={2.3}>
            <TitleAtom type="h2">Serviços</TitleAtom>
            <MultipleDataListBox data={serviceData} subTitle="Serviço" />
          </GridAtom>
        )}

        {bookingData && (
          <ExtraInfo
            data={bookingData}
          />
        )}
      </GridAtom>
    </ContainerAtom>
  );
};

export default BookingDetailOrganism;
