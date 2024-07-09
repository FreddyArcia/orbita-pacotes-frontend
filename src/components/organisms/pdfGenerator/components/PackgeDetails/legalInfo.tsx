import { Text, View } from "@react-pdf/renderer";
import { styles } from "../../style";
import { FullPackageData } from "@/api/packages/type";
import { SalesData } from ".";

export const LegalInfo = ({
  data,
  salesData,
}: {
  data: FullPackageData;
  salesData?: SalesData;
}) => {
  const date = () => {
    const dateToday = new Date();
    const day = dateToday.getDate().toString().padStart(2, "0");
    const month = (dateToday.getMonth() + 1).toString().padStart(2, "0");
    const year = dateToday.getFullYear();
    const formateDate = `${day}/${month}/${year}`;
    return formateDate;
  };
  return (
    <View
      render={({ pageNumber }) =>
        pageNumber % 2 === 0 && (
          <View>
            <Text style={[styles.small_text, { marginBottom: 30 }]}>
              Este documento foi elaborado pela marca Orbila com o intuito de
              fornecer informações detalhadas sobre os serviços oferecidos. No
              entanto, é importante salientar que este documento não gera
              qualquer vínculo legal entre a Orbila e o cliente. A sua posse não
              confere ao cliente o direito de exigir a manutenção do preço dos
              serviços aqui descritos, uma vez que estes preços podem ser
              ajustados ao longo do tempo em função de diversos fatores.
              Recomendamos que todos os clientes revisem regularmente os termos
              e condições dos nossos serviços e consultem a Orbila para obter
              informações atualizadas sobre preços e condições. Orbila
              reserva-se o direito de alterar os preços e as condições de
              serviço sem aviso prévio.
            </Text>
            <View style={{ justifyContent: "flex-end" }}>
              <Text style={[styles.small_text]}>
                Código do pacote:{" "}
                <Text style={{ fontWeight: 500 }}>
                  {data.package_search?.package_details.uuid_id}
                </Text>
              </Text>
              {salesData && (
                <View style={{ justifyContent: "flex-end" }}>
                  <Text style={[styles.small_text, { fontWeight: 700 }]}>
                    Código de Referência DataSync:{" "}
                    <Text style={{ color: "#4992B1", fontWeight: 500 }}>
                      {salesData.refCode}
                    </Text>
                  </Text>
                  <Text style={[styles.small_text, { fontWeight: 700 }]}>
                    Código de Reserva:{" "}
                    <Text style={{ color: "#4992B1", fontWeight: 500 }}>
                      {salesData.bookingCode}
                    </Text>
                  </Text>
                </View>
              )}

              <Text style={[styles.text, { marginTop: salesData ? 30 : 15 }]}>
                {date()}
              </Text>
            </View>
          </View>
        )
      }
    />
  );
};
