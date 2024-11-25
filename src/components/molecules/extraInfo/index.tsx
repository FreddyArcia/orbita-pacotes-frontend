import { PreBookingInfo } from "@/api/packages/bookings/type";
import {
  DividingLineAtom,
  GridAtom,
  RowAtom,
  TitleAtom,
} from "@/components/atoms";
import { PseudoTable } from "@/components/atoms/pseudoTable";
import { formatNumberWithCommas } from "@/utils";

export const ExtraInfo = ({
  data,
  totalPrice = 0,
}: {
  data: PreBookingInfo;
  totalPrice?: number;
}) => {
  if (!data) return;

  const emissionConditions = data.emission_conditions?.map((item) => {
    return [
      item.description,
      item.date_limit,
      formatNumberWithCommas(item.value).toString() + " €",
    ];
  });

  const cancellationConditions = data.cancellation_conditions?.map((item) => {
    return [
      item.description,
      item.date_from ?? "---",
      item.date_to ?? "---",
      item.penalty,
      formatNumberWithCommas(Number(item.amount)).toString() + " €",
    ];
  });
  const paymentDates = data.payment_dates?.map((item) => {
    return [
      item.description,
      item.date,
      formatNumberWithCommas(item.amount).toString() + " €",
    ];
  });

  return (
    <GridAtom gap={5}>
      {data.observations?.length > 0 && (
        <GridAtom gap={5}>
          <DividingLineAtom orientation="h" />
          <TitleAtom type="h1">Observações</TitleAtom>
          <GridAtom gap={2} style={{ wordWrap: "break-word" }}>
            {data.observations.map((item, index) => (
              <p key={index + 1} style={{ width: "100%" }}>
                {item.text}
              </p>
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
      {(data.payment_dates.length > 0 || totalPrice) && (
        <GridAtom gap={5}>
          <DividingLineAtom orientation="h" />
          <RowAtom justifyContent="space-between" gap={2}>
            <GridAtom style={{ width: "initial", flex: 11 }}>
              <TitleAtom type="span">Total</TitleAtom>
            </GridAtom>
            <GridAtom style={{ width: "initial", flex: 1, minWidth: 85 }}>
              {totalPrice > 0 ? (
                <TitleAtom type="span">
                  {formatNumberWithCommas(totalPrice)} €
                </TitleAtom>
              ) : data.payment_dates[0].amount ? (
                <TitleAtom type="span">
                  {formatNumberWithCommas(data.payment_dates[0].amount)} €
                </TitleAtom>
              ) : (
                <TitleAtom type="span">0 €</TitleAtom>
              )}
            </GridAtom>
          </RowAtom>
        </GridAtom>
      )}
    </GridAtom>
  );
};
