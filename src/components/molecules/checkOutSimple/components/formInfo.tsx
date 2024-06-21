import { DividingLineAtom, GridAtom, TitleAtom } from "@/components/atoms";
import { PseudoTable } from "@/components/atoms/pseudoTable";

export const FormInfo = () => {
  return (
    <GridAtom gap={5}>
      <DividingLineAtom orientation="h" />
      <TitleAtom type="h1">Observações</TitleAtom>
      <GridAtom gap={4}>
        <ul>
          <li style={{padding: 8}}>
            IMPORTANTE: Recordamos a importância de que os clientes comprovem os
            documentos necessários para a viagem em concretos e as suas
            condições particulares através da informação do Portal das
            Comunidades Portuguesas::
            https://portaldascomunidades.mne.gov.pt/pt/vai-viajar/conselhos-aos-viajantes.
            No caso de nacionalidades distintas à portuguesa devem consultar o
            seu Consulado / Embaixada.
          </li>
          <li style={{padding: 8}}>
            Bagagem de cabina. Consulte a política de bagagem de mão da sua
            companhia aérea.
          </li>
          <li style={{padding: 8}}>
            Cash from US USD cannot be used in Cuba. Who comes to Cuba, whether
            they are clients or not, should not bring USD in cash because they
            cannot exchange it, nor deposit it anywhere, they must exchange the
            USD abroad before traveling and come with another foreign currency
            to Cuba:
          </li>
        </ul>
      </GridAtom>
      <DividingLineAtom orientation="h" />
      <TitleAtom type="h1">Condições de Emissão</TitleAtom>
      <GridAtom gap={4}>
        <PseudoTable
          headData={["Descrição", "Data limite", "Valor"]}
          boddyData={[
            [
              <p>
                <b> Condiçoes de Emissão</b>
                <br />
                Apenas garantimos o preço da tarifa aérea mediante pagamento
                para emissão no dia da realização da reserva. Caso a tarifa não
                seja emitida no momento da reserva poderão existir alterações ao
                PVP. Junto com a confirmação iremos enviar Referência Multibanco
                para pagamento.
              </p>,
              "15/05/24",
              "7139.61 €",
            ],
          ]}
        />
      </GridAtom>
      <DividingLineAtom orientation="h" />
      <TitleAtom type="h1">Condições de Cancelamento</TitleAtom>
      <GridAtom gap={4}>
        <PseudoTable
          headData={["Descrição", "Desde", "Até", "Penalização", "Montante"]}
          boddyData={[
            [
              "Aviação - Após emissão o cancelamento é conforme as regras da tarifa.",
              "15/05/24",
              "15/05/24",
              "50%",
              "7139.61 €",
            ],
            [
              "Valor total - Nos 30 dias anteriores à viagem.",
              "15/05/24",
              "15/05/24",
              "40%",
              "3569.80 €",
            ],
          ]}
        />
      </GridAtom>
      <DividingLineAtom orientation="h" />
      <TitleAtom type="h1">Datas de Pagamento</TitleAtom>
      <GridAtom gap={4}>
        <PseudoTable
          headData={["Descrição", "Até", "Montante"]}
          boddyData={[
            [
              "Aviação - Após emissão o cancelamento é conforme as regras da tarifa.",
              "15/05/24",
              "7139.61 €",
            ],
            [
              "Valor total - Nos 30 dias anteriores à viagem.",
              "15/05/24",
              "3569.80 €",
            ],
          ]}
        />
      </GridAtom>
      <DividingLineAtom orientation="h" />
      <GridAtom direction="row" justifyContent="space-between" gap={2}>
        <GridAtom style={{ width: "initial", flex: 10 }}>
          <TitleAtom type="span">Total</TitleAtom>
        </GridAtom>
        <GridAtom style={{ width: "initial", flex: 1 }}>
          <TitleAtom type="span">7139.61 €</TitleAtom>
        </GridAtom>
      </GridAtom>
    </GridAtom>
  );
};
