import "./style.css";

type DividingLineAtomType = {
  orientation?: string;
  style?: any;
  className?: string;
};

export const DividingLineAtom = ({
  orientation,
  style,
  className,
}: DividingLineAtomType) => {
  return (
    <span
      className={`dividingLineAtom ${
        orientation === "h" ? "horizontalOrientation" : ""
      } ${className}`}
      style={{ ...style }}
    ></span>
  );
};

export default DividingLineAtom;
