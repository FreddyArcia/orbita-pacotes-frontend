import { FullPackageData } from "@/api/packages/type";
import { Document, Page, Text, Image, View } from "@react-pdf/renderer";
import { styles } from "../style";
import windmillLogo from "@/assets/Orbita-logo.png";
import { SummaryMolecule } from "./summary";
import { PriceTableMolecule } from "./priceTable";
import { HotelsInfo } from "./hoteslInfo";
import { FlightInfo } from "./flightInfo";
import { ServicesInfo } from "./servicesInfo";
import { LegalInfo } from "./legalInfo";
import { Pagination } from "./pagination";

export const PackgeDetails = ({ data }: { data: FullPackageData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View>
        <Image src={windmillLogo} style={styles.logo} />
      </View>
      <Text style={styles.title}>Detalhes da Pesquisa</Text>
      <SummaryMolecule {...data} />
      <Text style={styles.title}>Detalhes de pacote</Text>
      <PriceTableMolecule {...data} />
      <HotelsInfo {...data} />
      <Pagination pageNumber={1} totalPages={2} />
    </Page>
    <Page size="A4" style={styles.page}>
      <FlightInfo {...data} />
      <ServicesInfo {...data} />
      <LegalInfo {...data} />
      <Pagination pageNumber={2} totalPages={2} />
    </Page>
  </Document>
);
