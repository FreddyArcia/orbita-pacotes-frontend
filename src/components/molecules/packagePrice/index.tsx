import { useAtom } from "jotai";
import { useMemo } from "react";
import { packDataStore } from "@/store/packages/packDataAtom";
import { summarizeGuests } from "@/components/molecules/searchDetails/utils/summarizeGuests";
import { formatNumberWithCommas } from "@/utils";
import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import { ButtonAtom, GridAtom, TitleAtom } from "@/components/atoms";
import { handlePackFullPrice } from "@/api/utils";

export const PriceInfo = ({
  style,
  textColor,
  small,
  step,
  onCallBack,
}: {
  style?: React.CSSProperties;
  textColor?: string;
  small?: boolean;
  step: number;
  onCallBack: (step: number) => void;
}) => {
  const [packData] = useAtom(packDataStore);
  const guestNumber: number = packData.package_search?.distributions
    ? summarizeGuests(packData.package_search?.distributions, false)
    : 0;

  const price = useMemo(() => {
    const {fullPrice} = handlePackFullPrice(packData);
    return fullPrice 
  }, [packData]);

  return (
    <GridAtom gap={4} style={style}>
      <GridAtom gap={4}>
        {!small && <TitleAtom type="h2">Preço</TitleAtom>}
        <GridAtom gap={2}>
          {!small && (
            <GridAtom gap={0}>
              <TitleAtom type="span" style={{ color: textColor }}>
                {formatNumberWithCommas(
                  Number((price / guestNumber).toFixed(2))
                )}
                € por pessoa
              </TitleAtom>
              <TitleAtom type="span" style={{ color: textColor, opacity: 0.5 }}>
                Preço de base{" "}
                {formatNumberWithCommas(
                  Number(packData.package_details.total_price.toFixed(2))
                )}
                €
              </TitleAtom>
            </GridAtom>
          )}
          <GridAtom>
            <TitleAtom type="h1" style={{ fontSize: 32, color: textColor }}>
              {formatNumberWithCommas(Number(price.toFixed(2)))}€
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
        </GridAtom>
      </GridAtom>
      {!small && (
        <GridAtom gap={1}>
          {step === 1 && (
            <ButtonAtom
              style={{ width: "100%" }}
              onClick={() => onCallBack(step)}
            >
              Reservar
            </ButtonAtom>
          )}
          {step === 2 && (
            <ButtonAtom
              style={{ width: "100%" }}
              onClick={() => onCallBack(step)}
            >
              Continuar Reserva
            </ButtonAtom>
          )}
          <ButtonAtom
            style={{ width: "100%" }}
            onClick={() => console.log("[Orçamentador]")}
            variant="outlined"
            startIcon={<ArrowBackIosNewRoundedIcon />}
          >
            Orçamentador
          </ButtonAtom>
        </GridAtom>
      )}
    </GridAtom>
  );
};

