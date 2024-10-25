import { Grid } from "@mui/material";
import { ColumnAtomProps } from "./type";
import useWindowSize from "@/hooks/useWindowSize";

export const ColumnAtom = ({
  children,
  xs,
  sm,
  md,
  lg,
  style,
  justifyContent,
  alignItems,
  direction,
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
  className,
  flex,
}: ColumnAtomProps) => {
  const { width } = useWindowSize();

  const determinePadding = () => {
    if (width >= 1200 && p_lg) return p_lg;
    if (width >= 992 && p_md) return p_md;
    if (width >= 768 && p_sm) return p_sm;
    if (width < 768 && p_xs) return p_xs;
    return p;
  };
  return (
    <Grid
      flex={flex ?? 1}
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
      className={className ?? ''}
      style={style}
    >
      {children}
    </Grid>
  );
};

export default ColumnAtom;
