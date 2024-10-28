import {
  bedIcon,
  customerPayment,
  operatorPayment,
  pingIcon,
} from "@/assets/icons";

type Icon = "bed" | "ping" | "customer-payment" | "operator-payment";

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
  }
};
export default IconAtom;
