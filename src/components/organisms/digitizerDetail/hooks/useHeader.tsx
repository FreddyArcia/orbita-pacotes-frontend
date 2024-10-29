import useWindowDimensions from "@/hooks/useWindowDimensions";
import { useState } from "react";

export const useHeader = () => {
  const [anchorMenu, setAnchorMenu] = useState<null | HTMLElement>(null);
  const { width } = useWindowDimensions();
  const openMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorMenu(event.currentTarget);
  };
  const closeMenu = () => {
    setAnchorMenu(null);
  };

  return { openMenu, closeMenu, width, anchorMenu };
};
