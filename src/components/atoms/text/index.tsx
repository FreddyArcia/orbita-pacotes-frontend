
import "./style.css";

export type TextAtomProps = {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
  type?: 'body' | 'small' | 'big'
};

export const TextAtom = ({
  children,
  style,
  className,
  type
}: TextAtomProps) => {
  return (
    <p
      className={`${className} textAtom style_${type ?? 'small'} text-gray-100 `}
      style={{ ...style }}
    >
      {children}
    </p>
  );
};

export default TextAtom;
