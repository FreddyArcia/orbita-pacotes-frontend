import { useAtom } from "jotai";
import { useMemo } from "react";
import { packDataStore } from "@/store/packages/packDataAtom";
import { summarizeGuests } from "@/components/molecules/searchDetails/utils/summarizeGuests";
import { formatNumberWithCommas } from "@/utils";
import { GridAtom, RowAtom, TitleAtom } from "@/components/atoms";
import { handlePackFullPrice } from "@/api/utils";
import { ActionsModule } from "./components/ActionsModule";

export const PriceInfo = ({
  style,
  textColor,
  small,
  step,
  onCallBack,
  onEstimatorCallBack,
  request_uuid,
  loading,
}: PriceInfoProps) => {
  const [packData] = useAtom(packDataStore);
  const guestNumber: number = packData?.package_search?.availability_request
    .distributions
    ? summarizeGuests(
        packData?.package_search?.availability_request.distributions,
        false
      )
    : 0;

  const price = useMemo(() => {
    return handlePackFullPrice(packData);
  }, [packData]);

  return (
    <RowAtom
      gap={4}
      style={{ ...style, flexFlow: "wrap" }}
      alignItems="flex-end"
    >
      <GridAtom style={{ flex: 1 }} gap={4}>
        {!small && <TitleAtom type="h2">Preço</TitleAtom>}
        <GridAtom gap={2}>
          {price.fullPrice !== price.mainTotalPrice && !small && (
            <GridAtom gap={1}>
              <TitleAtom type="span" style={{ color: textColor, fontSize: 14 }}>
                <b>Antes</b>
                <br />
                {formatNumberWithCommas(
                  Number(price.mainTotalPrice?.toFixed(2))
                )}
                €
              </TitleAtom>
            </GridAtom>
          )}
          <GridAtom>
            <TitleAtom type="h1" style={{ fontSize: 32, color: textColor }}>
              {formatNumberWithCommas(price.fullPrice)}€
            </TitleAtom>
            {!small && (
              <TitleAtom
                type="span"
                style={{
                  fontSize: 12,
                  fontStyle: "italic",
                  color: "#78858C",
                }}
              >
                <em>IVA incluído</em>
              </TitleAtom>
            )}
            {!small && price && (
              <TitleAtom
                type="span"
                style={{
                  fontSize: 12,
                  fontStyle: "italic",
                  color: "#78858C",
                }}
              >
                Suplementos Aéreos Incluídos
              </TitleAtom>
            )}
          </GridAtom>
          {!small && (
            <GridAtom gap={1}>
              <TitleAtom type="span" style={{ color: textColor }}>
                {formatNumberWithCommas(
                  Number((price.fullPrice / guestNumber).toFixed(2))
                )}
                € por pessoa
              </TitleAtom>
            </GridAtom>
          )}
        </GridAtom>
      </GridAtom>
      {!small && (
        <ActionsModule
          loading={loading}
          request_uuid={request_uuid}
          step={step}
          onCallBack={onCallBack}
          onEstimatorCallBack={onEstimatorCallBack}
        />
      )}
    </RowAtom>
  );
};
