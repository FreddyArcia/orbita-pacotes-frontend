import { TitleAtom } from "../../../../atoms"

export const lowPrice = (newPrice: number, oldPrice: number) => {
    return (
      <TitleAtom type="span" style={{ fontWeight: 400, display: 'block'}}>
        O preço diminuiu {(oldPrice - newPrice).toFixed(2)}€ de {oldPrice.toFixed(2)} € para{" "}
        <span style={{ color: "#5EBBE3" }}>
          {newPrice.toFixed(2)}€ 
        </span>
      </TitleAtom>
    )
  }