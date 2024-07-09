import { ContainerAtom, GridAtom, TitleAtom } from "../../atoms";
import { DataListBox } from "./components/dataListBox";
import { MultipleDataListBox } from "./components/multipleDataListBox";
import {
  testAgentInfoData,
  testArrayDist,
  testArrayGuests,
  testArrayService,
  testGeneralInfoData,
  testPaymentInfoData,
} from "./lib";
import { HeaderActions } from "./components/headerActions";
import { ExtraInfo } from "@/components/molecules/extraInfo";
import preBookingTestData from "@/api/testData/preBookingTestData.json";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { get_booking_details } from "@/api/packages/bookings";
import { GetBookingDetailsResponse } from "@/api/packages/bookings/type";
export interface BookingDetailData {}

export const BookingDetailOrganism = () => {
  const { booking_uuid } = useParams();
  const [_bookingData, setBookingData] =
    useState<GetBookingDetailsResponse | null>(null);

  useEffect(() => {
    if (booking_uuid) {
      get_booking_details({ booking_uuid }).then((response) => {
        console.log("[response] [get_booking_details]", response);
        setBookingData(response.data as GetBookingDetailsResponse);
      });
    }
  }, [booking_uuid]);
  return (
    <ContainerAtom>
      <GridAtom p={2} gap={8}>
        <HeaderActions />

        <DataListBox title="Informações gerais" data={testGeneralInfoData} />

        <DataListBox title="Dados da agência" data={testAgentInfoData} />

        <DataListBox
          title="Informações de pagamento"
          data={testPaymentInfoData}
        />

        <GridAtom gap={2.3}>
          <TitleAtom type="h2">Informações de alojamento</TitleAtom>
          <MultipleDataListBox data={testArrayDist} subTitle="Estadia" />
        </GridAtom>

        <GridAtom gap={2.3}>
          <TitleAtom type="h2">Passageiros</TitleAtom>
          <MultipleDataListBox data={testArrayGuests} subTitle="Passageiro" />
        </GridAtom>

        <GridAtom gap={2.3}>
          <TitleAtom type="h2">Serviços</TitleAtom>
          <MultipleDataListBox data={testArrayService} subTitle="Serviço" />
        </GridAtom>

        <ExtraInfo data={preBookingTestData} />
      </GridAtom>
    </ContainerAtom>
  );
};

export default BookingDetailOrganism;
