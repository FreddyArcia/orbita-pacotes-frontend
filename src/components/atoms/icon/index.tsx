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
  size?: number;
}

export const IconAtom = ({ icon, color, size }: IconAtomProps) => {
  const fillColor = color ?? "#26343C";

  switch (icon) {
    case "bed": {
      return bedIcon(fillColor, size);
    }
    case "ping": {
      return pingIcon(fillColor, size);
    }
    case "customer-payment": {
      return customerPayment(fillColor, size);
    }
    case "operator-payment": {
      return operatorPayment(fillColor, size);
    }
    case "one-file": {
      return oneFile(fillColor, size);
    }
    case "many-files": {
      return manyFiles(fillColor, size);
    }
  }
};
export default IconAtom;
