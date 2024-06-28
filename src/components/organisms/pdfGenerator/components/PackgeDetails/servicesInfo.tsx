import { useMemo } from "react";
import { Text, View } from "@react-pdf/renderer";
import { FullPackageData, PackageServices } from "@/api/packages/type";
import { styles } from "../../style";
import { BusIcon, VerifiedIcon, VerifiedUserIcon } from "../icons";

export const ServicesInfo = (data: FullPackageData) => {
  const packServicesStays = useMemo(() => data.package_services, [data]);

  return (
    <View style={styles.section}>
      <View style={[styles.row, { marginBottom: 8 }]}>
        <Text style={[styles.sub_title, styles.sub_title_bold]}>Serviços</Text>
      </View>

      <View style={styles.row}>
        <View style={styles.columnW11}>
          <Text style={styles.text_bold}>Descrição</Text>
        </View>

        <View style={[styles.column, { minWidth: 18 }]}>
          <View>
            <Text style={[styles.text_bold, { textAlign: "center" }]}>
              Situação
            </Text>
          </View>
        </View>
      </View>
      {packServicesStays?.map((service: PackageServices, _index: number) => {
        return (
          <View style={styles.row} key={service.id}>
            <View style={styles.columnW11}>
              <View style={styles.row}>
                <View>
                  {service.type === "transfer" ? (
                    <BusIcon />
                  ) : service.type === "insurance" ? (
                    <VerifiedUserIcon />
                  ) : (
                    <VerifiedIcon />
                  )}
                </View>
                <View>
                  <Text style={styles.text}>{service.title}</Text>
                </View>
              </View>
            </View>

            <View style={[styles.column, { minWidth: 18 }]}>
              <View>
                <Text style={[styles.text, { textAlign: "center" }]}>OK</Text>
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
};
