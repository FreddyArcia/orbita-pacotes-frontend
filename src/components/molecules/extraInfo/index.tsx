
import { PreBookingInfo } from "@/api/packages/bookings/type";
import { DividingLineAtom, GridAtom, TitleAtom } from "@/components/atoms";
import { PseudoTable } from "@/components/atoms/pseudoTable";
import { formatNumberWithCommas } from "@/utils";

export const ExtraInfo = ({ data }: { data: PreBookingInfo }) => {

  const emissionConditions = data?.emissionConditions?.map((item) => {
    return [
      item.description,
      item.dateLimit,
      formatNumberWithCommas(item.value).toString() + " €",
    ];
  });

  const cancellationConditions = data?.cancellationConditions?.map((item) => {
    return [
      item.description,
      item.from,
      item.to,
      item.penalty,
      formatNumberWithCommas(item.amount).toString() + " €",
    ];
  });
  const paymentDates = data?.paymentDates?.map((item) => {
    return [
      item.description,
      item.date,
      formatNumberWithCommas(item.amount).toString() + " €",
    ];
  });

  return (
    <GridAtom gap={5}>
      {data?.observations?.length > 0 && (
        <GridAtom gap={5}>
          <DividingLineAtom orientation="h" />
          <TitleAtom type="h1">Observações</TitleAtom>
          <GridAtom gap={2} style={{ wordWrap: "break-word" }}>
            {data.observations.map((item, index) => (
              <p key={index + 1} style={{ width: "100%" }}>{item.text}</p>
            ))}
          </GridAtom>
        </GridAtom>
      )}

      {emissionConditions?.length > 0 && (
        <GridAtom gap={5}>
          <DividingLineAtom orientation="h" />
          <TitleAtom type="h1">Condições de Emissão</TitleAtom>
          <GridAtom gap={4}>
            <PseudoTable
              headData={["Descrição", "Data limite", "Valor"]}
              boddyData={emissionConditions}
            />
          </GridAtom>
        </GridAtom>
      )}

      {cancellationConditions?.length > 0 && (
        <GridAtom gap={5}>
          <DividingLineAtom orientation="h" />
          <TitleAtom type="h1">Condições de Cancelamento</TitleAtom>
          <GridAtom gap={4}>
            <PseudoTable
              headData={[
                "Descrição",
                "Desde",
                "Até",
                "Penalização",
                "Montante",
              ]}
              boddyData={cancellationConditions}
            />
          </GridAtom>
        </GridAtom>
      )}

      {paymentDates?.length > 0 && (
        <GridAtom gap={5}>
          <DividingLineAtom orientation="h" />
          <TitleAtom type="h1">Datas de Pagamento</TitleAtom>
          <GridAtom gap={4}>
            <PseudoTable
              headData={["Descrição", "Até", "Montante"]}
              boddyData={paymentDates}
            />
          </GridAtom>
        </GridAtom>
      )}
      {data?.total && (
        <GridAtom gap={5}>
          <DividingLineAtom orientation="h" />
          <GridAtom direction="row" justifyContent="space-between" gap={2}>
            <GridAtom style={{ width: "initial", flex: 10 }}>
              <TitleAtom type="span">Total</TitleAtom>
            </GridAtom>
            <GridAtom style={{ width: "initial", flex: 1 }}>
              <TitleAtom type="span">
                {formatNumberWithCommas(data.total)} €
              </TitleAtom>
            </GridAtom>
          </GridAtom>
        </GridAtom>
      )}
    </GridAtom>
  );
};
