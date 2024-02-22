import { GridAtom } from "..";
import './style.css'

interface ImgAtomProps {
  url: string;
  alt: string;
  style?: any;
  width: number;
  height: number;
  nameClass?: string;
}

export const ImgAtom = ({
  url,
  alt,
  style,
  width,
  height,
  nameClass,
}: ImgAtomProps) => {
  return (
    <GridAtom nameClass={`ImgAtom ${nameClass}`} style={{ ...style }}>
      <img src={url} alt={alt} width={width} height={height} />
    </GridAtom>
  );
};

export default ImgAtom;
