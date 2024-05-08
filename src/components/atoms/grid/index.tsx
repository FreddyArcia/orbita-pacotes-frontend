import { Grid, GridDirection } from "@mui/material";
import { useEffect, useState } from "react";

export type GridAtomProps = {
  children?: React.ReactNode;
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  style?: React.CSSProperties;
  direction?: GridDirection;
  justifyContent?: string;
  alignItems?: string;
  m?: number;
  p?: number;
  pt?: number;
  pb?: number;
  pl?: number;
  pr?: number;
  p_lg?: number;
  p_md?: number;
  p_sm?: number;
  p_xs?: number;
  gap?: number;
  nameClass?: string;
};
export const GridAtom = ({
  children,
  xs,
  sm,
  md,
  lg,
  style,
  direction,
  justifyContent,
  alignItems,
  m,
  p,
  pt,
  pb,
  pl,
  pr,
  p_lg,
  p_md,
  p_sm,
  p_xs,
  gap,
  nameClass,
}: GridAtomProps) => {
    const [windowSize, setWindowSize] = useState(window.innerWidth);

    useEffect(() => {
      const handleResize = () => {
        setWindowSize(window.innerWidth);
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);
  
    // Aquí puedes definir una función para determinar el padding según el tamaño de la pantalla
    const determinePadding = () => {
      if (windowSize >= 1200 && p_lg) return p_lg;
      if (windowSize >= 992 && p_md) return p_md;
      if (windowSize >= 768 && p_sm) return p_sm;
      if (windowSize < 768 && p_xs) return p_xs;
      return p; // Retornar el padding por defecto si no hay ningún valor específico
    };
  return (
    <Grid
      gap={gap ?? 0}
      p={determinePadding()}
      pt={pt}
      pb={pb}
      pl={pl}
      pr={pr}
      m={m ?? 0}
      xs={xs ?? 0}
      sm={sm ?? 0}
      md={md ?? 0}
      lg={lg ?? 0}
      container
      item
      direction={direction ?? "column"}
      justifyContent={justifyContent ?? "flex-start"}
      alignItems={alignItems ?? "flex-start"}
      className={nameClass}
      style={style}
    >
      {children}
    </Grid>
  );
};

export default GridAtom;
