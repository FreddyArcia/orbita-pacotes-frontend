import "./style.css";

type DividingLineAtomType = {
  orientation?: 'h' | 'v';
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
        orientation === "h" ? "horizontalOrientation" : "vertivalOrientation"
      } ${className}`}
      style={{ ...style }}
    ></span>
  );
};

export default DividingLineAtom;
