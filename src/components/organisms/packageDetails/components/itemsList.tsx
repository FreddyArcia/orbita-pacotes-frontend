import { GridAtom, TitleAtom } from "@/components/atoms";
import { formatNumberWithCommas } from "@/utils";

interface PropsType {
  value: number;
  text?: string;
  simbol?: string;
}

const Item = ({ text, value, simbol }: PropsType) => {
  return (
    <GridAtom direction="row" justifyContent="space-between">
      <TitleAtom style={{ flex: "initial", width: "auto" }} type="span">
        {text}
      </TitleAtom>
      <TitleAtom style={{ flex: "initial", width: "auto" }} type="span">
        {formatNumberWithCommas(Number(value.toFixed(2)))}
        {simbol}
      </TitleAtom>
    </GridAtom>
  );
};

export const PVP = ({ text, value }: PropsType) => (
  <Item text={text ?? "Preço (PVP)"} value={value} simbol="€" />
);
export const Commitionable = ({ text, value }: PropsType) => (
  <Item text={text ?? "Commissary"} value={value} simbol="€" />
);
export const NonCommitionable = ({ text, value }: PropsType) => (
  <Item text={text ?? "Não comissionável"} value={value} simbol="€" />
);
export const CommitionPercentage = ({ text, value }: PropsType) => (
  <Item text={text ?? "Comissão (%)"} value={value} simbol="%" />
);
export const Commition = ({ text, value }: PropsType) => (
  <Item text={text ?? "Comissão (€)"} value={value} simbol="€" />
);
export const CommittionTaxes = ({ text, value }: PropsType) => (
  <Item text={text ?? "Imposto de comissão"} value={value} simbol="€" />
);
export const NetPrice = ({ text, value }: PropsType) => (
  <Item text={text ?? "Preço líquido"} value={value} simbol="€" />
);
