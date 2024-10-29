import {
  bedIcon,
  customerPayment,
  operatorPayment,
  pingIcon,
} from "@/assets/icons";
import { manyFiles } from "@/assets/icons/manyFiles";
import { oneFile } from "@/assets/icons/oneFile";

type Icon =
  | "bed"
  | "ping"
  | "customer-payment"
  | "operator-payment"
  | "one-file"
  | "many-files";

interface IconAtomProps {
  icon: Icon;
  color?: string;
}

export const IconAtom = ({ icon, color }: IconAtomProps) => {
  const fillColor = color ?? "#26343C";

  switch (icon) {
    case "bed": {
      return bedIcon(fillColor);
    }
    case "ping": {
      return pingIcon(fillColor);
    }
    case "customer-payment": {
      return customerPayment(fillColor);
    }
    case "operator-payment": {
      return operatorPayment(fillColor);
    }
    case "one-file": {
      return oneFile(fillColor);
    }
    case "many-files": {
      return manyFiles(fillColor);
    }
  }
};
export default IconAtom;
