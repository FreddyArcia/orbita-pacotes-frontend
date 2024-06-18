import { Text, View } from "@react-pdf/renderer";
import { styles } from "../style";
import { FullPackageData } from "@/api/packages/type";

export const LegalInfo = (data: FullPackageData) => {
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
              <Text style={styles.small_text}>
                Este documento foi elaborado pela marca Orbila com o intuito de
                fornecer informações detalhadas sobre os serviços oferecidos. No
                entanto, é importante salientar que este documento não gera
                qualquer vínculo legal entre a Orbila e o cliente. A sua posse
                não confere ao cliente o direito de exigir a manutenção do preço
                dos serviços aqui descritos, uma vez que estes preços podem ser
                ajustados ao longo do tempo em função de diversos fatores.
                Recomendamos que todos os clientes revisem regularmente os
                termos e condições dos nossos serviços e consultem a Orbila para
                obter informações atualizadas sobre preços e condições. Orbila
                reserva-se o direito de alterar os preços e as condições de
                serviço sem aviso prévio.
              </Text>
              <View style={{ justifyContent: "flex-end" }}>
                <Text
                  style={[
                    styles.small_text,
                    { textAlign: "right", justifyContent: "flex-end" },
                  ]}
                >
                  {data.package_search?.package_details.uuid_id}
                </Text>
                <Text
                  style={[
                    styles.text,
                    { textAlign: "right", justifyContent: "flex-end" },
                  ]}
                >
                  {date()}
                </Text>
              </View>
            </View>
          )
        }
      />
    )
}