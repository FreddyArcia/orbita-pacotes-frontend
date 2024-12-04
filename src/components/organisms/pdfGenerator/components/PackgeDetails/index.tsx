import { FullPackageData } from "@/api/packages/type";
import { Document, Page, Text, Image, View } from "@react-pdf/renderer";
import { styles } from "../../style";
import windmillLogo from "@/assets/Orbita-logo.png";
import { SummaryMolecule } from "./summary";
import { PriceTableMolecule } from "./priceTable";
import { HotelsInfo } from "./hoteslInfo";
import { FlightInfo } from "./flightInfo";
import { ServicesInfo } from "./servicesInfo";
import { LegalInfo } from "./legalInfo";
import { Pagination } from "../pagination";

export interface SalesData {
  bookingCode: string;
  refCode: string;
}

export const PackgeDetails = ({
  data,
  salesData,
}: {
  data: FullPackageData;
  salesData?: SalesData;
}) => {
  return (
    <Document>
      {/* Página 1 */}
      <Page size="A4" style={styles.page}>
        <View
          style={[
            styles.row,
            { justifyContent: "space-between", alignItems: "center" },
          ]}
        >
          <Image src={windmillLogo} style={styles.logo} />
          {salesData && (
            <Text style={[styles.sub_title_bold, { color: "#2B5769" }]}>
              Reserva efetuada com sucesso!
            </Text>
          )}
        </View>
        <Text style={styles.title}>Detalhes da Pesquisa</Text>
        <SummaryMolecule {...data} />
        <Text style={styles.title}>Detalhes de pacote</Text>
        <PriceTableMolecule {...data} />
        <HotelsInfo {...data} />
        <Pagination pageNumber={1} totalPages={2} />
      </Page>
      {/* Página 2 */}
      <Page size="A4" style={styles.page}>
        <FlightInfo {...data} />
        <ServicesInfo {...data} />
        <LegalInfo data={data} salesData={salesData} />
        <Pagination pageNumber={2} totalPages={2} />
      </Page>
    </Document>
  );
};
