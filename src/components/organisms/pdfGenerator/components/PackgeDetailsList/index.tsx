import { FullPackageData } from "@/api/packages/type";
import { Document, Page, Text, Image, View } from "@react-pdf/renderer";
import { styles } from "../../style";
import windmillLogo from "@/assets/Orbita-logo.png";

import { Pagination } from "../pagination";
import { SummaryMolecule } from "../PackgeDetails/summary";
import { HotelsInfo } from "../PackgeDetails/hoteslInfo";
import { FlightInfo } from "../PackgeDetails/flightInfo";
import { ServicesInfo } from "../PackgeDetails/servicesInfo";
import { LegalInfo } from "../PackgeDetails/legalInfo";

export interface SalesData {
  bookingCode: string;
  refCode: string;
}

export const PackgeDetailsList = ({
  data,
  salesData,
}: {
  data: Array<FullPackageData>;
  salesData?: SalesData;
}) => {
  const numberOfPagesPerItem = 2;
  const totalPages = data.length * numberOfPagesPerItem;

  return (
    <Document>
      {data.map((item, itemIndex) => {
        return Array.from({ length: numberOfPagesPerItem }, (_, pageIndex) => {
          const currentPage =
            numberOfPagesPerItem * itemIndex + (pageIndex + 1);
          return (
            <Page size="A4" style={styles.page} key={currentPage}>
              {/* Página 1 */}
              {pageIndex === 0 && (
                <>
                  <View
                    style={[
                      styles.row,
                      { justifyContent: "space-between", alignItems: "center" },
                    ]}
                  >
                    <Image src={windmillLogo} style={styles.logo} />
                    {salesData && (
                      <Text
                        style={[styles.sub_title_bold, { color: "#2B5769" }]}
                      >
                        Reserva efetuada com sucesso!
                      </Text>
                    )}
                  </View>
                  <Text style={styles.title}>Detalhes da Pesquisa</Text>
                  <SummaryMolecule {...item} />
                  <HotelsInfo {...item} />
                  <FlightInfo {...item} />
                  <Pagination
                    pageNumber={currentPage}
                    totalPages={totalPages}
                  />
                </>
              )}

              {/* Página 2 */}
              {pageIndex === 1 && (
                <>
                  <ServicesInfo {...item} />
                  <LegalInfo data={item} salesData={salesData} />
                  <Pagination
                    pageNumber={currentPage}
                    totalPages={totalPages}
                  />
                </>
              )}
            </Page>
          );
        });
      })}
    </Document>
  );
};
