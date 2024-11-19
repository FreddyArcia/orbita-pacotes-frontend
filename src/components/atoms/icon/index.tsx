import {
  bedIcon,
  customerPayment,
  operatorPayment,
  pingIcon,
} from "@/assets/icons";
import { bellIcon } from "@/assets/icons/bellIcon";
import { manyFiles } from "@/assets/icons/manyFiles";
import { oneFile } from "@/assets/icons/oneFile";

type Icon =
  | "bed"
  | "bell"
  | "customer-payment"
  | "many-files"
  | "operator-payment"
  | "one-file"
  | "ping";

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
    case "bell": {
      return bellIcon(fillColor, size);
    }
    case "customer-payment": {
      return customerPayment(fillColor, size);
    }
    case "many-files": {
      return manyFiles(fillColor, size);
    }
    case "operator-payment": {
      return operatorPayment(fillColor, size);
    }
    case "one-file": {
      return oneFile(fillColor, size);
    }
    case "ping": {
      return pingIcon(fillColor, size);
    }
  }
};
export default IconAtom;
