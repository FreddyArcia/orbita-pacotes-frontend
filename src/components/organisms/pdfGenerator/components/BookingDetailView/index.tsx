import { Document, Page, Text, Image, View } from "@react-pdf/renderer";
import { styles } from "../../style";
import windmillLogo from "@/assets/Orbita-logo.png";
import { Pagination } from "../pagination";
import { GetBookingDetailsResponse } from "@/api/packages/bookings/type";
import { useBookingDetail } from "@/components/organisms/bookingDetail/hooks/useBookingDetail";
import { DataListBox } from "./dataListBox";
import { MultipleDataListBox } from "./multipleDataListBox";

export const BookingDetailView = ({
  data,
}: {
  data: GetBookingDetailsResponse;
}) => {
  const {
    serviceData,
    passengersData,
    hotelsData,
    flightData,
    paymentInfo,
    agentInfoData,
    generalInfoData,
  } = useBookingDetail(data);
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View
          style={[
            styles.row,
            { justifyContent: "space-between", alignItems: "center" },
          ]}
        >
          <Image src={windmillLogo} style={styles.logo} />
        </View>
        {generalInfoData && (
          <DataListBox title="Informações gerais" data={generalInfoData} />
        )}
        {agentInfoData && (
          <DataListBox title="Dados da agência" data={agentInfoData} />
        )}
        {paymentInfo && data?.payment_dates.length! > 0 && (
          <DataListBox title="Informações de pagamento" data={paymentInfo} />
        )}
        {hotelsData && (
          <View style={styles.box}>
            <Text style={styles.title}>Informações de alojamento</Text>
            <MultipleDataListBox data={hotelsData} subTitle="Estadia" />
          </View>
        )}
        <Pagination pageNumber={1} totalPages={3} />
      </Page>
      <Page size="A4" style={styles.page}>
        <View style={styles.row}></View>
        {flightData && (
          <View style={styles.box}>
            <Text style={styles.title}>Informações de voos</Text>
            <MultipleDataListBox data={flightData} subTitle="Voo" />
          </View>
        )}

        {passengersData && (
          <View style={styles.box}>
            <Text style={styles.title}>Passageiros</Text>
            <MultipleDataListBox data={passengersData} subTitle="Passageiro" />
          </View>
        )}
        <Pagination pageNumber={2} totalPages={3} />
      </Page>
      <Page size="A4" style={styles.page}>
      <View style={styles.row}></View>

        {serviceData && (
          <View style={styles.box}>
            <Text style={styles.title}>Serviços</Text>
            <MultipleDataListBox data={serviceData} subTitle="Serviço" />
          </View>
        )}
        <Pagination pageNumber={3} totalPages={3} />
      </Page>
    </Document>
  );
};
