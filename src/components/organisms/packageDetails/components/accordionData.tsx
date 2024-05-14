import {
  DividingLineAtom,
  GridAtom,
  ListAtom,
  SpaceAtom,
  TitleAtom,
} from "@/components/atoms";
import { PriceInfo } from "@/components/molecules";
import {
  Commition,
  CommitionPercentage,
  Commitionable,
  CommittionTaxes,
  NetPrice,
  NonCommitionable,
  PVP,
} from "./itemsList";
import { PackageDetails } from "@/api/packages/type";

export const priceData = (data: PackageDetails) => ({
  id: "Informações de Hóspedes",
  header: (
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
      <PriceInfo
        style={{ flex: "none", width: "auto" }}
        textColor="var(--mainBtnColor)"
        small
        step={2}
      />
    </GridAtom>
  ),
  content: (
    <GridAtom gap={3}>
      <SpaceAtom />
      <DividingLineAtom orientation="h" />
      {data && (
        <ListAtom
          gap={3}
          listData={[
            data.price_pvp && <PVP value={data.price_pvp!} />,
            <Commitionable value={data.commissionable_price!} />,
            <NonCommitionable value={data.noncommissionable_price!} />,
            <CommitionPercentage value={data.commition_percentage!} />,
            <Commition value={data.commition_value!} />,
            data.committion_taxes && <CommittionTaxes value={data.committion_taxes!} />,
            <NetPrice value={data.net_price!} />,
          ]}
        />
      )}
    </GridAtom>
  ),
});
