import { Text, View } from "@react-pdf/renderer";
import { styles } from "../../style";
import { FullPackageData } from "@/api/packages/type";
import { formatNumberWithCommas } from "@/utils";
import { useMemo } from "react";
import { handlePackFullPrice } from "@/api/utils";

export const PriceTableMolecule = (data: FullPackageData) => {

  const price = useMemo(() => {
    const { mainTotalPrice } = handlePackFullPrice(data);
    return Number(mainTotalPrice);
  }, [data]);

  const commitionPercentage = Number(data.package_details?.commition_percentage!)

  return (
    <View style={styles.section}>
      <View style={[styles.row, {alignItems: 'center'}]}>
        <View style={styles.columnW4}>
          <Text style={styles.text_bold}>Preço Total</Text>
          <Text style={styles.small_text}>IVA incluído</Text>
        </View>
        <View style={styles.column}>
          <Text
            style={[styles.sub_title, { color: "#4992B1", textAlign: "right" }]}
          >
            {formatNumberWithCommas(Number(price.toFixed(2)))}€
          </Text>
        </View>
      </View>
      <View style={{borderTop: '1px solid #A3ABB0', opacity: .4}} />
      {data.package_details?.commissionable_price! && (
        <View style={styles.row}>
          <View style={styles.columnW4}>
            <Text style={styles.text}>Comissionável</Text>
          </View>
          <View style={styles.column}>
            <Text style={[styles.text, { textAlign: "right" }]}>
              {formatNumberWithCommas(
                Number(data.package_details.commissionable_price)
              )}
              €
            </Text>
          </View>
        </View>
      )}

      {data.package_details?.noncommissionable_price! && (
        <View style={styles.row}>
          <View style={styles.columnW4}>
            <Text style={styles.text}>Não comissionável</Text>
          </View>
          <View style={styles.column}>
            <Text style={[styles.text, { textAlign: "right" }]}>
              {formatNumberWithCommas(
                Number(data.package_details.noncommissionable_price)
              )}
              €
            </Text>
          </View>
        </View>
      )}

      {data.package_details?.commition_percentage! && (
        <View style={styles.row}>
          <View style={styles.columnW4}>
            <Text style={styles.text}>Comissão (%)</Text>
          </View>
          <View style={styles.column}>
            <Text style={[styles.text, { textAlign: "right" }]}>
              {formatNumberWithCommas(
                Number(commitionPercentage.toFixed(2))
              )}
              %
            </Text>
          </View>
        </View>
      )}

      {data.package_details?.commition_value! && (
        <View style={styles.row}>
          <View style={styles.columnW4}>
            <Text style={styles.text}>Comissão (€)</Text>
          </View>
          <View style={styles.column}>
            <Text style={[styles.text, { textAlign: "right" }]}>
              {formatNumberWithCommas(
                Number(data.package_details?.commition_value!)
              )}
              €
            </Text>
          </View>
        </View>
      )}
      {data.package_details?.commition_taxes! && (
        <View style={styles.row}>
          <View style={styles.columnW4}>
            <Text style={styles.text}>Imposto de comissão</Text>
          </View>
          <View style={styles.column}>
            <Text style={[styles.text, { textAlign: "right" }]}>
              {formatNumberWithCommas(
                Number(data.package_details?.commition_taxes!)
              )}
              €
            </Text>
          </View>
        </View>
      )}
      {data.package_details?.net_price! && (
        <View style={[styles.row, {marginTop: 8}]}>
          <View style={styles.columnW4}>
            <Text style={styles.text}>Preço líquido</Text>
          </View>
          <View style={styles.column}>
            <Text style={[styles.text, { textAlign: "right" }]}>
              {formatNumberWithCommas(
                Number(data.package_details?.net_price!)
              )}
              €
            </Text>
          </View>
        </View>
      )}
    </View>
  );
};
