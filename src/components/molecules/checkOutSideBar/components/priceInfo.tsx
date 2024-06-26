import { handlePackFullPrice } from "@/api/utils";
import { GridAtom, TitleAtom } from "@/components/atoms";
import { packDataStore } from "@/store/packages/packDataAtom";
import { formatNumberWithCommas } from "@/utils";
import { useAtom } from "jotai";
import { useMemo } from "react";

export const PriceInfo = () => {
  const [packData] = useAtom(packDataStore);

  const price = useMemo(() => {
    const { fullPrice } = handlePackFullPrice(packData);
    return fullPrice;
  }, [packData]);

  return (
    <GridAtom gap={2}>
      <GridAtom direction="row" justifyContent="space-between" pr={4}>
        <TitleAtom type="h2" style={{ flex: 1, width: "auto" }}>
          Preço Total
          <TitleAtom
            type="span"
            style={{
              fontWeight: 400,
              color: "#939498",
              display: "block",
              fontSize: 12,
            }}
          >
            IVA incluído
          </TitleAtom>
        </TitleAtom>
        <TitleAtom type="h1" style={{ color: "#4992B1" }}>
          {formatNumberWithCommas(Number(price.toFixed(2)))}€
        </TitleAtom>
      </GridAtom>
    </GridAtom>
  );
};
