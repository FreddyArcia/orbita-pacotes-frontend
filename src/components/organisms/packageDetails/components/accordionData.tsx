import {
  DividingLineAtom,
  GridAtom,
  ListAtom,
  SpaceAtom,
  TitleAtom,
} from "@/components/atoms";
import {
  Commition,
  CommitionPercentage,
  Commitionable,
  CommittionTaxes,
  NetPrice,
  NonCommitionable,
  PVP,
} from "./itemsList";
import { FullPackageDetails } from "@/api/packages/type";
import { useMemo } from "react";
import { handlePackFullPrice } from "@/api/utils";
import { useAtom } from "jotai";
import { packDataStore } from "@/store/packages/packDataAtom";
import { formatNumberWithCommas } from "@/utils";

const Header = () => {
  const [packData] = useAtom(packDataStore);
  const price = useMemo(() => {
    const { fullPrice } = handlePackFullPrice(packData!);
    return Number(fullPrice);
  }, [packData]);
  return (
    <GridAtom
      direction="row"
      justifyContent="space-between"
      alignItems="center"
      pr={4}
    >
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
  );
};

export const priceData = (data: FullPackageDetails) => ({
  id: "Informações de Hóspedes",
  header: <Header />,
  content: (
    <GridAtom gap={3}>
      <SpaceAtom />
      <DividingLineAtom orientation="h" />
      {data && (
        <ListAtom
          gap={3}
          listData={[
            data.price_pvp ? (
              <PVP value={String(data.price_pvp! ?? "")} />
            ) : undefined,
            <Commitionable value={String(data.commissionable_price! ?? "")} />,
            <NonCommitionable
              value={String(data.noncommissionable_price! ?? "")}
            />,
            <CommitionPercentage
              value={String(data?.commition_percentage! ?? "")}
            />,
            <Commition value={String(data.commition_value! ?? "")} />,
            data.commition_taxes ? (
              <CommittionTaxes value={String(data.commition_taxes! ?? "")} />
            ) : undefined,
            <NetPrice value={String(data.net_price! ?? "")} />,
          ].filter((i) => i)}
        />
      )}
    </GridAtom>
  ),
});
