import { Text, View } from "@react-pdf/renderer";
import { styles } from "../../style";
import { FullPackageData } from "@/api/packages/type";
import { distributionsText } from "@/api/utils";
import { uxDateFormat } from "@/utils";
export const SummaryMolecule = (data: FullPackageData) => {
  return (
    <View style={styles.section}>
      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.small_text}>Destino</Text>
          <Text style={styles.text_bold}>
            {data.package_search?.availability_request.check_in_dates.origin}
          </Text>
        </View>

        <View style={styles.columnW2}>
          <Text style={styles.small_text}>Pacote</Text>
          <Text style={styles.text_bold}>
            {data.package_search?.package_details.product_name}
          </Text>
        </View>

        {data.package_search && (
          <View style={styles.column}>
            <Text style={styles.small_text}>Datas</Text>
            <Text style={styles.text_bold}>
              {uxDateFormat(
                data.package_search.availability_request.check_in_dates.date,
                true
              )}
            </Text>
          </View>
        )}

        {data.package_search && (
          <View style={styles.column}>
            <Text style={styles.small_text}>Número de noites</Text>
            <Text style={styles.text_bold}>
              {
                data.package_search.availability_request.package_details
                  .nights[0]
              }
              noites
            </Text>
          </View>
        )}

        {data.package_search && (
          <View style={styles.columnW2}>
            <Text style={styles.small_text}>Distribuição</Text>
            <Text style={styles.text_bold}>
              {distributionsText(
                data.package_search.availability_request.distributions.length,
                [
                  data.package_search.availability_request.distributions.reduce(
                    (sum, item) => sum + item.adults,
                    0
                  ),
                ],
                [
                  data.package_search.availability_request.distributions.reduce(
                    (sum, item) => sum + item.children,
                    0
                  ),
                ]
              ).text ?? "..."}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};
