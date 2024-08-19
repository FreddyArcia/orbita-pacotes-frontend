import { GridAtom } from "..";
import './style.css'

interface ImgAtomProps {
  url: string;
  alt: string;
  style?: any;
  width: number;
  height: number;
  className?: string;
}

export const ImgAtom = ({
  url,
  alt,
  style,
  width,
  height,
  className,
}: ImgAtomProps) => {
  return (
    <GridAtom className={`ImgAtom ${className}`} style={{ ...style }}>
      <img src={url} alt={alt} width={width} height={height} />
    </GridAtom>
  );
};

export default ImgAtom;
