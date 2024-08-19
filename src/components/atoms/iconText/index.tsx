import GridAtom from "../grid";
import "./style.css";

type InconTextAtomType = {
  icon: string | React.ReactNode;
  label?: string;
  labelNode?: React.ReactNode;
  bold?: boolean;
  style?: any;
  className?: string;
  alignItems?: "center" | "flex-start" | "flex-end" | "stretch";
  big?: boolean;
};

export const IconTextAtom = ({
  icon,
  label,
  labelNode,
  bold,
  big,
  style,
  className,
  alignItems,
}: InconTextAtomType) => {
  const isIconByUrl = typeof icon === "string";

  return (
    <GridAtom
      direction="row"
      alignItems={alignItems ?? "flex-start"}
      justifyContent="flex-start"
      className={"iconTextAtom " + (className ?? "") + (big ? "Big_item" : "")}
      style={{ ...style }}
    >
      <GridAtom alignItems="center" justifyContent="center" className="icon">
        {isIconByUrl ? <img src={icon} alt={label} /> : icon}
      </GridAtom>
      <GridAtom className={`text ${bold ? "bold" : ""}`}>
        <p style={{ lineHeight: "1.2em", marginTop: 1 }}>{labelNode ?? label}</p>
      </GridAtom>
    </GridAtom>
  );
};

export default IconTextAtom;
