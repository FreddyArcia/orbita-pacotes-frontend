import { Document, Page, Text, Image, View } from "@react-pdf/renderer";
import { styles } from "../../style";
import windmillLogo from "@/assets/Orbita-logo.png";
import { Pagination } from "../pagination";
import { GetBookingDetailsResponse } from "@/api/packages/bookings/type";
import { useBookingDetail } from "@/components/organisms/bookingDetail/hooks/useBookingDetail";
import { DataListBox } from "./dataListBox";
import { MultipleDataListBox } from "./multipleDataListBox";
import { formatNumberWithCommas } from "@/utils";

export const BookingDetailView = ({
  data,
}: {
  data: GetBookingDetailsResponse | null;
}) => {
  const {
    serviceData,
    passengersData,
    hotelsData,
    flightData,
    paymentInfo,
    agentInfoData,
    taxInfoData,
    generalInfoData,
  } = useBookingDetail(data!);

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
          {data?.selected_data?.package_details.total_price && (
            <Text style={[styles.sub_title_bold, { color: "#2B5769" }]}>
              Valor:{" "}
              {formatNumberWithCommas(
                Number(
                  Number(
                    data.selected_data.package_details.total_price
                  ).toFixed(2)
                )
              )}
              €
            </Text>
          )}
        </View>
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

        <Pagination pageNumber={1} totalPages={3} />
      </Page>
      <Page size="A4" style={styles.page}>
        <View style={styles.row}></View>
        {hotelsData && (
          <View style={styles.box}>
            <Text style={styles.title}>Informações de alojamento</Text>
            <MultipleDataListBox data={hotelsData} subTitle="Estadia" />
          </View>
        )}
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

        <View style={{ borderTop: "1px solid #A3ABB0", opacity: 0.4 }} />
        {data?.observations && (
          <View style={styles.box}>
            <Text style={styles.title}>Observações</Text>
            {data?.observations.map((obs, inx) => (
              <Text key={inx + 1} style={styles.text}>
                {obs.text}
              </Text>
            ))}
          </View>
        )}

        <Pagination pageNumber={3} totalPages={3} />
      </Page>
    </Document>
  );
};
