import { useEffect, useState } from "react";
import ButtonAtom from "../button";
import GridAtom from "../grid";
import LabelAtom from "../label";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import "./style.css";

type AddSubtractControlAtomType = {
  max?: number;
  min?: number;
  position?: number;
  defaultStart?: number;
  setFunction: any;
  label: string;
  value: string;
  resetValue?: number;
  cleanValue?: boolean;
  disabled?:boolean;
};
export const AddSubtractControlAtom = ({
  defaultStart,
  setFunction,
  label,
  value,
  max,
  min,
  position,
  resetValue,
  cleanValue,
  disabled,
}: AddSubtractControlAtomType) => {
  const [higherValue, setHigherValue] = useState(false);

  const [lessValue, setLessValue] = useState(false);

  const [quantity, setQuantity] = useState(defaultStart ?? min ?? 0);

  const handleCallback = (n: number) => {
    if (n === 1 && quantity < (max ?? 100)) {
      console.log(quantity);
      setQuantity((prevQuantity) => prevQuantity + 1);
      setFunction({
        position: position,
        quantity: quantity + 1,
        label: label,
        value: value,
        isAdding: true,
      });
    } else if (n === 0 && quantity > (min ?? 0)) {
      console.log(quantity);
      setQuantity((prevQuantity) => prevQuantity - 1);
      setFunction({
        position: position,
        quantity: quantity - 1,
        label: label,
        value: value,
        isAdding: false,
      });
    }
  };

  let btnSize = 20;
  const btnStyle = {
    width: btnSize,
    minWidth: btnSize,
    height: btnSize,
    borderRadius: btnSize,
    padding: "0",
    margin: "0px 5px",
    fontSize: "16px",
    display: "flex",
    justContent: "center",
  };

  const btnActive = {
    background: "#ededed",
  };

  useEffect(() => {
    quantity === min ? setLessValue(true) : setLessValue(false);
    quantity === max ? setHigherValue(true) : setHigherValue(false);
  }, [quantity]);

  useEffect(() => {
    if (resetValue && resetValue != quantity) {
      setQuantity(resetValue ?? 0);
    }
  }, [resetValue]);

  useEffect(() => {
    if (cleanValue) {
      setQuantity(defaultStart ?? min ?? 1);
    }
  }, [cleanValue]);

  return (
    <GridAtom
      direction="row"
      lg={12}
      p={0}
      alignItems="center"
      justifyContent="center"
      nameClass={`addSubtractControlAtom ${disabled ? 'disabled': ''}`}
    >
      <LabelAtom className="mainLabel">{label}</LabelAtom>
      <ButtonAtom
        style={{ ...btnStyle, btnActive }}
        onClick={() => handleCallback(0)}
        disabled={lessValue}
      >
        <RemoveIcon />
      </ButtonAtom>
      <LabelAtom>{quantity}</LabelAtom>
      <ButtonAtom
        style={{ ...btnStyle }}
        onClick={() => handleCallback(1)}
        disabled={higherValue}
      >
        <AddIcon />
      </ButtonAtom>
    </GridAtom>
  );
};

export default AddSubtractControlAtom;
