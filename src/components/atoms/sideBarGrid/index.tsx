import { useEffect, useState } from "react";
import { GridAtomProps } from "../grid/type";
import GridAtom from "../grid";
import { responsivePadding } from "../grid/lib";
import './style.css'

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
  nameClass,
  alignItems,
  sidebarNode,
  justifyContent,
}: CombinedProps) => {
  const [windowSize, setWindowSize] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <GridAtom
      gap={gap ?? 2}
      p={Number(
        responsivePadding(windowSize, {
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
      nameClass={`${nameClass} SidebarStructureAtom`}
      style={style}
    >
      <GridAtom
        nameClass={`${sticky ? "StickyMode" : ""} SideBar`}
        style={{ top: stickyTop ?? "initial"}}
      >
        {sidebarNode}
      </GridAtom>
      <GridAtom nameClass="SideGrid">{children}</GridAtom>
    </GridAtom>
  );
};
