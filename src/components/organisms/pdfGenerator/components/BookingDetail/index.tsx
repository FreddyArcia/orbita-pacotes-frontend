import { Document, Page, Text, Image, View } from "@react-pdf/renderer";
import { styles } from "../../style";
import windmillLogo from "@/assets/Orbita-logo.png";
import { Pagination } from "../pagination";
import { BookingDetailData } from "@/components/organisms/bookingDetail";

export interface SalesData {
  bookingCode: number;
  refCode: number;
}

export const BookingDetail = ({}: {
  data: BookingDetailData;
  salesData?: SalesData;
}) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View
        style={[
          styles.row,
          { justifyContent: "space-between", alignItems: "center" },
        ]}
      >
        <Image src={windmillLogo} style={styles.logo} />

        <Text style={[styles.sub_title_bold, { color: "#2B5769" }]}>
          Detalhes de Reserva!
        </Text>
      </View>
      <Text style={styles.title}>Sin datos...</Text>

      <Pagination pageNumber={1} totalPages={2} />
    </Page>
  </Document>
);
