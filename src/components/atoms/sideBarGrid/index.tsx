import { GridAtomProps } from "../grid/type";
import GridAtom from "../grid";
import { responsivePadding } from "../grid/lib";
import "./style.css";
import useWindowSize from "@/hooks/useWindowSize";

interface SideBarGridProps {
  sidebarNode?: React.ReactNode;
  stickyTop?: string | number;
  sticky?: boolean;
}
type CombinedProps = GridAtomProps & SideBarGridProps;

export const SideBarGridAtom = ({
  m,
  p,
  xs,
  sm,
  md,
  lg,
  pt,
  pb,
  pl,
  pr,
  gap,
  p_lg,
  p_md,
  p_sm,
  p_xs,
  style,
  sticky,
  children,
  stickyTop,
  direction,
  className,
  alignItems,
  sidebarNode,
  justifyContent,
}: CombinedProps) => {
  const { width } = useWindowSize();
  
  return (
    <GridAtom
      gap={gap ?? 2}
      p={Number(
        responsivePadding(width, {
          p_lg: p_lg!,
          p_md: p_md!,
          p_sm: p_sm!,
          p_xs: p_xs!,
          p: p!,
        })
      )}
      pt={pt}
      pb={pb}
      pl={pl}
      pr={pr}
      m={m}
      xs={xs}
      sm={sm}
      md={md}
      lg={lg}
      direction={direction ?? "row"}
      justifyContent={justifyContent ?? "stretch"}
      alignItems={alignItems ?? "stretch"}
      className={`${className} SidebarStructureAtom`}
      style={{...style}}
    >
      {width >= 968 && <GridAtom
        className={`${sticky ? "StickyMode" : ""} SideBar`}
        style={{ top: stickyTop ?? "initial"}}
      >
        {sidebarNode}
      </GridAtom>}
      <GridAtom className="SideGrid">{children}</GridAtom>
    </GridAtom>
  );
};
